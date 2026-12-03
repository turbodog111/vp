import AppKit
import WebKit

@main struct ListeningQA {
    @MainActor static func main() {
        let app = NSApplication.shared
        app.setActivationPolicy(.prohibited)
        Task { @MainActor in
            do { try await run(); exit(0) } catch { print("WebKit QA:", error); exit(1) }
        }
        app.run()
    }
    @MainActor static func run() async throws {
        let url = URL(string: CommandLine.arguments[1])!
        guard url.host == "127.0.0.1" else { throw NSError(domain: "Loopback fixture required", code: 1) }
        var windows: [NSWindow] = []
        defer { for w in windows { w.orderOut(nil) } }
        func browser(_ width: Int) -> WKWebView {
            let config = WKWebViewConfiguration()
            config.websiteDataStore = .nonPersistent()
            config.mediaTypesRequiringUserActionForPlayback = []
            if #available(macOS 14.0, *) { config.preferences.inactiveSchedulingPolicy = .none }
            let rect = NSRect(x: -14000, y: -14000, width: width, height: 640)
            let window = NSWindow(contentRect: rect, styleMask: .borderless, backing: .buffered, defer: false)
            let web = WKWebView(frame: window.contentView!.bounds, configuration: config)
            window.contentView = web; window.orderBack(nil); windows.append(window)
            web.load(URLRequest(url: url)); return web
        }
        func js(_ web: WKWebView, _ script: String, _ args: [String:Any] = [:]) async throws -> Any? {
            try await web.callAsyncJavaScript(script, arguments: args, in: nil, contentWorld: .page)
        }
        func wait(_ web: WKWebView, _ predicate: String) async throws {
            for _ in 0..<110 {
                if (try? await js(web, "return !!(" + predicate + ")")) as? Bool == true { return }
                try await Task.sleep(nanoseconds: 100_000_000)
            }
            let label = (try? await js(web, "return document.getElementById('stats-status')?.textContent")) as? String ?? ""
            throw NSError(domain: "Timed out: " + predicate + " / " + label, code: 2)
        }
        let a = browser(1024), b = browser(320)
        for page in [a,b] {
            try await wait(page, "document.querySelector('.song-row')")
            _ = try await js(page, "document.querySelector('[data-view=stats]').click()")
        }
        let auth = """
            const form = document.getElementById('stats-auth');
            if (invite) {document.getElementById('stats-mode').click(); form.elements.invite.value=invite;}
            form.elements.username.value='qabrowser';form.elements.password.value='silent fixture password';
            form.requestSubmit();
            """
        _ = try await js(a, auth, ["invite":ProcessInfo.processInfo.environment["VP_QA_INVITE"]!])
        try await wait(a, "document.getElementById('stats-total').textContent==='0s'")
        _ = try await js(b, auth, ["invite":""])
        try await wait(b, "document.getElementById('stats-total').textContent==='0s'")
        let play = "document.querySelector('[data-view=library]').click();document.querySelector('.song-row .song-name').click();"
        _ = try await js(a, play)
        try await wait(a, "document.getElementById('audio').currentTime>=3.1")
        _ = try await js(a, "document.getElementById('audio').pause();document.querySelector('[data-view=stats]').click();")
        try await wait(a, "document.querySelector('.stats-row time')")
        _ = try await js(b, "document.getElementById('stats-refresh').click()")
        try await wait(b, "document.querySelector('.stats-row time')")
        let first = (try await js(b, "return parseInt(document.getElementById('stats-total').textContent)")) as! Int
        _ = try await js(b, """
            const original=window.fetch;
            window.fetch=(url,opts)=>String(url).startsWith('http://127.0.0.1:18442/')
              ? Promise.reject(new TypeError('offline fixture')) : original.call(window,url,opts);
            """)
        _ = try await js(b, play)
        try await wait(b, "document.getElementById('audio').currentTime>=2.2")
        _ = try await js(b, "const m=document.getElementById('audio');m.pause();m.currentTime=30;document.querySelector('[data-view=stats]').click()")
        try await wait(b, "Object.keys(localStorage).some(k=>k.startsWith('vp.listening.packet.v1:'))")
        _ = try await js(b, "window.oldTestDocument=true")
        b.reload()
        try await wait(b, "!window.oldTestDocument && document.querySelector('.song-row') && !document.getElementById('stats-report').hidden")
        _ = try await js(b, "document.querySelector('[data-view=stats]').click()")
        try await wait(b, "parseInt(document.getElementById('stats-total').textContent)>=\(first+1)")
        let after = (try await js(b, "return parseInt(document.getElementById('stats-total').textContent)")) as! Int
        guard first >= 2, after < 12 else { throw NSError(domain:"Seek was counted", code:3) }
        _ = try await js(a, "document.getElementById('stats-refresh').click()")
        try await wait(a, "parseInt(document.getElementById('stats-total').textContent)===\(after)")
        _ = try await js(a, "document.getElementById('stats-breakdown').open=true;const f=document.getElementById('stats-focus');f.selectedIndex=1;f.dispatchEvent(new Event('change'))")
        try await wait(a, "document.querySelector('#stats-day-list dd')?.textContent===document.getElementById('stats-total').textContent")
        try await wait(b, "document.querySelector('#view-stats').scrollWidth<=document.querySelector('#view-stats').clientWidth+1")
        _ = try await js(b, "document.getElementById('stats-logout').click()")
        try await wait(b, "!document.getElementById('stats-auth').hidden && !document.querySelector('.stats-row')")
        print("Two independent WebKit stores: shared totals", first, "->", after, "seconds; offline replay after reload, per-song dates, seek, 320px layout and sign-out passed.")
    }
}
