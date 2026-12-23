package __PKG__;

import android.app.Activity;
import android.content.Context;
import android.print.PrintAttributes;
import android.print.PrintManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;
import android.webkit.WebViewClient;

/* طباعة التقارير وحفظها PDF عبر نظام أندرويد (تحديث 137):
   window.HIHAndroid.printHtml(html, title, landscape) يفتح نافذة الطباعة وفيها «حفظ بصيغة PDF» */
public class HihPrint {
    private final Activity act;
    private WebView holder;

    public HihPrint(Activity a) { act = a; }

    @JavascriptInterface
    public void printHtml(final String html, final String title, final boolean landscape) {
        act.runOnUiThread(new Runnable() {
            @Override public void run() {
                final WebView w = new WebView(act);
                holder = w;
                w.setWebViewClient(new WebViewClient() {
                    private boolean done = false;
                    @Override public void onPageFinished(WebView v, String url) {
                        if (done) return;
                        done = true;
                        try {
                            PrintManager pm = (PrintManager) act.getSystemService(Context.PRINT_SERVICE);
                            String job = (title == null || title.trim().isEmpty()) ? "HIH" : title.trim();
                            PrintAttributes.Builder b = new PrintAttributes.Builder()
                                .setMediaSize(landscape ? PrintAttributes.MediaSize.ISO_A4.asLandscape() : PrintAttributes.MediaSize.ISO_A4);
                            pm.print(job, v.createPrintDocumentAdapter(job), b.build());
                        } catch (Exception e) { /* تجاهل */ }
                    }
                });
                w.loadDataWithBaseURL("about:blank", html == null ? "" : html, "text/html", "UTF-8", null);
            }
        });
    }
}
