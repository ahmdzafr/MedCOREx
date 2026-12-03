import Cocoa
import WebKit
import Network

final class LibraryServer {
    let root: URL
    let listener: NWListener
    let queue = DispatchQueue(label: "MedCORE.library")
    init(root: URL) throws {
        self.root = root
        let params = NWParameters.tcp
        params.requiredLocalEndpoint = .hostPort(host: "127.0.0.1", port: 18764)
        listener = try NWListener(using: params)
    }
    func start(ready: @escaping (Bool) -> Void) {
        listener.stateUpdateHandler = { state in
            if case .ready = state { DispatchQueue.main.async { ready(true) } }
            if case .failed = state { DispatchQueue.main.async { ready(false) } }
        }
        listener.newConnectionHandler = { [weak self] connection in
            guard let self = self else { return }
            connection.start(queue: self.queue)
            self.read(connection, buffer: Data())
        }
        listener.start(queue: queue)
    }
    func read(_ connection: NWConnection, buffer: Data) {
        connection.receive(minimumIncompleteLength: 1, maximumLength: 65536) { [weak self] data, _, done, error in
            guard let self = self else { return }
            var request = buffer
            if let data = data { request.append(data) }
            if request.range(of: Data("\r\n\r\n".utf8)) != nil {
                self.respond(connection, request: request)
            } else if !done && error == nil && request.count < 65536 {
                self.read(connection, buffer: request)
            } else { connection.cancel() }
        }
    }
    func respond(_ connection: NWConnection, request: Data) {
        let words = String(decoding: request, as: UTF8.self).components(separatedBy: "\r\n").first?.split(separator: " ") ?? []
        guard words.count >= 2, words[0] == "GET" || words[0] == "HEAD" else { connection.cancel(); return }
        let raw = String(words[1]).components(separatedBy: "?")[0]
        let path = raw.removingPercentEncoding ?? raw
        var status = "200 OK", type = "text/html; charset=utf-8", body = Data()
        if path == "/api/me" {
            body = Data("{\"ok\":false,\"user\":null}".utf8); type = "application/json"
        } else if path.hasPrefix("/api/") {
            status = "401 Unauthorized"; type = "application/json"
            body = Data("{\"error\":\"Use Online mode for account syncing.\"}".utf8)
        } else {
            var file = root.appendingPathComponent(path).standardizedFileURL
            if !file.path.hasPrefix(root.path + "/") && file.path != root.path {
                status = "403 Forbidden"
            } else {
                var directory: ObjCBool = false
                if FileManager.default.fileExists(atPath: file.path, isDirectory: &directory), directory.boolValue { file.appendPathComponent("index.html") }
                if !FileManager.default.fileExists(atPath: file.path), file.pathExtension.isEmpty {
                    let html = file.appendingPathExtension("html")
                    file = FileManager.default.fileExists(atPath: html.path) ? html : file.appendingPathComponent("index.html")
                }
                if !FileManager.default.fileExists(atPath: file.path), path.hasSuffix(".html") {
                    file = root.appendingPathComponent(String(path.dropLast(5))).appendingPathComponent("index.html")
                }
                if let data = try? Data(contentsOf: file) {
                    body = data
                    type = ["html":"text/html; charset=utf-8", "css":"text/css", "js":"application/javascript", "json":"application/json", "jsonl":"text/plain; charset=utf-8", "svg":"image/svg+xml", "png":"image/png", "woff2":"font/woff2"][file.pathExtension] ?? "application/octet-stream"
                } else { status = "404 Not Found"; body = Data("Resource not found.".utf8) }
            }
        }
        var response = Data("HTTP/1.1 \(status)\r\nContent-Type: \(type)\r\nContent-Length: \(body.count)\r\nCache-Control: no-cache\r\nConnection: close\r\n\r\n".utf8)
        if words[0] != "HEAD" { response.append(body) }
        connection.send(content: response, completion: .contentProcessed { _ in connection.cancel() })
    }
}

final class AppDelegate: NSObject, NSApplicationDelegate, WKNavigationDelegate, WKUIDelegate {
    var window: NSWindow!
    var web: WKWebView!
    var server: LibraryServer!
    var online = false
    var status: NSTextField!
    let offlineURL = URL(string: "http://127.0.0.1:18764/library/")!
    func applicationDidFinishLaunching(_ notification: Notification) {
        let menu = NSMenu()
        let appItem = NSMenuItem(); menu.addItem(appItem)
        let appMenu = NSMenu(); appItem.submenu = appMenu
        appMenu.addItem(withTitle: "About MedCORE", action: #selector(about), keyEquivalent: "")
        appMenu.addItem(.separator())
        appMenu.addItem(withTitle: "Quit MedCORE", action: #selector(NSApplication.terminate(_:)), keyEquivalent: "q")
        let editItem = NSMenuItem(); menu.addItem(editItem)
        let edit = NSMenu(title: "Edit"); editItem.submenu = edit
        for (title, action, key) in [("Copy", "copy:", "c"), ("Paste", "paste:", "v"), ("Select All", "selectAll:", "a")] { edit.addItem(withTitle: title, action: Selector(action), keyEquivalent: key) }
        NSApp.mainMenu = menu
        window = NSWindow(contentRect: NSRect(x: 0, y: 0, width: 1280, height: 840), styleMask: [.titled,.closable,.miniaturizable,.resizable], backing: .buffered, defer: false)
        window.title = "MedCORE — Offline Library"; window.minSize = NSSize(width: 820, height: 600); window.center()
        let config = WKWebViewConfiguration(); config.websiteDataStore = .default()
        web = WKWebView(frame: .zero, configuration: config); web.navigationDelegate = self; web.uiDelegate = self
        let toolbar = NSStackView(); toolbar.orientation = .horizontal; toolbar.spacing = 10; toolbar.edgeInsets = NSEdgeInsets(top: 10, left: 14, bottom: 10, right: 14)
        for (title, action) in [("←", #selector(back)), ("→", #selector(forward)), ("Reload", #selector(reload)), ("Offline Library", #selector(offlineMode)), ("Online Site", #selector(onlineMode))] {
            let button = NSButton(title: title, target: self, action: action); button.bezelStyle = .rounded; toolbar.addArrangedSubview(button)
        }
        status = NSTextField(labelWithString: "Offline · bundled resources · progress saved on this Mac"); status.textColor = .secondaryLabelColor; status.font = .systemFont(ofSize: 11); toolbar.addArrangedSubview(status)
        let content = window.contentView!
        for view in [toolbar,web!] { view.translatesAutoresizingMaskIntoConstraints = false; content.addSubview(view) }
        NSLayoutConstraint.activate([toolbar.topAnchor.constraint(equalTo: content.topAnchor),toolbar.leadingAnchor.constraint(equalTo: content.leadingAnchor),toolbar.trailingAnchor.constraint(equalTo: content.trailingAnchor),web.topAnchor.constraint(equalTo: toolbar.bottomAnchor),web.leadingAnchor.constraint(equalTo: content.leadingAnchor),web.trailingAnchor.constraint(equalTo: content.trailingAnchor),web.bottomAnchor.constraint(equalTo: content.bottomAnchor)])
        window.makeKeyAndOrderFront(nil); NSApp.activate(ignoringOtherApps: true)
        do {
            server = try LibraryServer(root: Bundle.main.resourceURL!.appendingPathComponent("Site"))
            server.start { [weak self] ready in
                guard let self = self else { return }
                if ready { self.offlineMode() } else { self.showError("The offline library could not start. Port 18764 may already be in use. Online mode remains available.") }
            }
        } catch { showError(error.localizedDescription) }
    }
    @objc func offlineMode() { online = false; window.title = "MedCORE — Offline Library"; status.stringValue = "Offline · progress saved on this Mac"; web.load(URLRequest(url: offlineURL)) }
    @objc func onlineMode() { online = true; window.title = "MedCORE — Online"; status.stringValue = "Online · sign in to sync account progress"; web.load(URLRequest(url: URL(string:"https://medcorex.pages.dev")!)) }
    @objc func back() { web.goBack() }
    @objc func forward() { web.goForward() }
    @objc func reload() { web.reload() }
    @objc func about() { NSApp.orderFrontStandardAboutPanel(options: [.applicationName:"MedCORE", .applicationVersion:"1.0", .credits:NSAttributedString(string:"Your medical study library. Bundled resources work offline. Online mode connects to MedCoreX for account access. Offline and online progress are stored separately.")]) }
    func showError(_ message: String) { let alert = NSAlert(); alert.messageText = "MedCORE"; alert.informativeText = message; alert.runModal() }
    func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction, decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        guard let url = action.request.url else { decisionHandler(.cancel); return }
        if ["127.0.0.1", "medcorex.pages.dev"].contains(url.host ?? "") || url.scheme == "about" { decisionHandler(.allow) }
        else { NSWorkspace.shared.open(url); decisionHandler(.cancel) }
    }
    func webView(_ webView: WKWebView, createWebViewWith configuration: WKWebViewConfiguration, for navigationAction: WKNavigationAction, windowFeatures: WKWindowFeatures) -> WKWebView? {
        if let url = navigationAction.request.url { web.load(URLRequest(url:url)) }; return nil
    }
    func webView(_ webView: WKWebView, didFailProvisionalNavigation navigation: WKNavigation!, withError error: Error) { if (error as NSError).code != NSURLErrorCancelled { status.stringValue = "Could not load page · try Offline Library" } }
    func applicationShouldTerminateAfterLastWindowClosed(_ sender: NSApplication) -> Bool { true }
}
let app = NSApplication.shared
let delegate = AppDelegate()
app.setActivationPolicy(.regular)
app.delegate = delegate
app.run()
