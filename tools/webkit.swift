// swiftc -O tools/webkit.swift -o <somewhere>/webkit && webkit <url> <width> <height> <out.png> <seconds> [script run before the picture]
// Opens a page in the WebKit that macOS ships (the engine of Safari, not Safari itself), prints its errors and saves a picture.
import AppKit
import WebKit
final class Probe: NSObject, WKScriptMessageHandler, WKNavigationDelegate {
  let a = CommandLine.arguments; var web: WKWebView!; var window: NSWindow!
  func userContentController(_ c: WKUserContentController, didReceive m: WKScriptMessage) { print("  ", m.body) }
  func webView(_ w: WKWebView, didFail n: WKNavigation!, withError e: Error) { print("FAILED", e.localizedDescription); exit(1) }
  func webView(_ w: WKWebView, didFailProvisionalNavigation n: WKNavigation!, withError e: Error) { print("FAILED", e.localizedDescription); exit(1) }
  func start() {
    let conf = WKWebViewConfiguration(), js = "addEventListener('error',e=>webkit.messageHandlers.log.postMessage('ERROR '+(e.message||e.target.src||e.target.href)),true);addEventListener('unhandledrejection',e=>webkit.messageHandlers.log.postMessage('REJECTED '+e.reason));for(const k of['error','warn']){const f=console[k];console[k]=(...x)=>{webkit.messageHandlers.log.postMessage(k+' '+x.join(' ').slice(0,400));f(...x)}}"
    conf.userContentController.addUserScript(WKUserScript(source: js, injectionTime: .atDocumentStart, forMainFrameOnly: true)); conf.userContentController.add(self, name: "log")
    let r = NSRect(x: 0, y: 0, width: Double(a[2])!, height: Double(a[3])!)
    web = WKWebView(frame: r, configuration: conf); web.navigationDelegate = self
    web.setValue(false, forKey: "windowOcclusionDetectionEnabled") // keep drawing when another window covers this one
    window = NSWindow(contentRect: r, styleMask: [.borderless], backing: .buffered, defer: false); window.contentView = web; window.level = .normal; window.orderFrontRegardless()
    web.load(URLRequest(url: URL(string: a[1])!))
    DispatchQueue.main.asyncAfter(deadline: .now() + Double(a[5])!) { [self] in
      web.callAsyncJavaScript(a.count > 6 ? a[6] : "return ''", arguments: [:], in: nil, in: .page) { r in
        if case .success(let v) = r, let s = v as? String, !s.isEmpty { print("  ", s) }; if case .failure(let e) = r { print("  SCRIPT", e) }
        let id = CGWindowID(self.window.windowNumber); let c = WKSnapshotConfiguration(); _ = id
        self.web.takeSnapshot(with: c) { i, e in if let t = i?.tiffRepresentation, let b = NSBitmapImageRep(data: t) { try? b.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: self.a[4])) } else { print("no picture", e ?? "") }; exit(0) }
      }
    }
  }
}
let app = NSApplication.shared; app.setActivationPolicy(.accessory); let p = Probe(); DispatchQueue.main.async { p.start() }; app.run()
