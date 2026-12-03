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
            config.userContentController.addUserScript(WKUserScript(source: """
                window.qaViolations=[];
                document.addEventListener('securitypolicyviolation', e => window.qaViolations.push(e.effectiveDirective));
                """, injectionTime: .atDocumentStart, forMainFrameOnly: true))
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
            guard try await js(page, "return (await document.fonts.load('600 16px \"Atkinson Hyperlegible Next\"','VP')).some(f=>f.status==='loaded')") as? Bool == true else {
                throw NSError(domain:"First-party variable font did not load", code:6)
            }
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
        try await wait(b, "!window.oldTestDocument && document.querySelector('.song-row') && document.getElementById('stats-auth-submit').textContent==='Unlock history'")
        _ = try await js(b, "document.querySelector('[data-view=stats]').click()")
        try await wait(b, "document.getElementById('stats-report').hidden && !document.getElementById('stats-account').hidden && Object.keys(JSON.parse(localStorage.getItem('vp.listening.auth.v1'))).sort().join(',')==='account,name,token'")
        // Replay queued listening before reading any history or requesting another read credential.
        try await wait(b, "!Object.keys(localStorage).some(k=>k.startsWith('vp.listening.packet.v1:'))")
        _ = try await js(b, auth, ["invite":""])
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
        guard try await js(b, "return (await fetch('/qa/verify-cold')).ok") as? Bool == true else {
            throw NSError(domain:"Unselected spatial theater requested data", code:4)
        }
        _ = try await js(b, """
            document.querySelector('[data-view=library]').click();
            [...document.querySelectorAll('.song-row .song-name')].find(e=>e.textContent.includes('Slow Glide')).click();
            """)
        try await wait(b, "Array.isArray(ddfLyricsCache?.lines) && ddfLeadMaps && spatialMapBySlug.jumpy_slow_glide")
        _ = try await js(b, "document.getElementById('audio').pause()")
        for page in [a,b] {
            let violations = try await js(page, "return window.qaViolations") as? [String]
            guard violations == [] else { throw NSError(domain:"CSP: " + (violations ?? ["unavailable"]).joined(separator:","), code:5) }
        }
        print("Two WebKit stores: shared totals", first, "->", after, "seconds; private unlock after reload, offline sync while locked, seek, 320px layout, sign-out and CSP passed.")
    }
}
