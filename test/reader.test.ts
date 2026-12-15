import { assert } from "chai";
import { ZoteroAPI } from "../src/modules/zoteroAPI";

describe("PDF reader", function () {
  it("adds a selection to the active reader when its sidebar is closed", async function () {
    this.timeout(20000);
    // zotero-plugin test 使用独立的数据目录 .scaffold/test/data。
    const root = Zotero.File.pathToFile(Zotero.DataDirectory.dir).parent.parent
      .parent.path;
    const paper = new Zotero.Item("journalArticle");
    paper.setField("title", "Marginalia reader test");
    await paper.saveTx();
    const attachment = await Zotero.Attachments.importFromFile({
      file: PathUtils.join(root, "test", "fixtures", "sample.pdf"),
      parentItemID: paper.id,
    });
    const reader = await Zotero.Reader.open(attachment.id);
    assert.isOk(reader);
    await reader._initPromise;
    const pane = Zotero.getMainWindow().ZoteroContextPane;
    pane.collapsed = true;
    const doc = reader._iframeWindow.document;
    const popup = doc.createElement("div");
    Zotero.Reader._dispatchEvent({
      type: "renderTextSelectionPopup",
      reader,
      doc,
      params: { annotation: { text: "MarginaliaPDFSample" } },
      append: (...nodes: Node[]) => popup.append(...nodes),
    });
    const buttons = popup.querySelectorAll("button");
    assert.lengthOf(buttons, 2);
    buttons[1].click();
    const selector = '#marginalia-quotes span[title="MarginaliaPDFSample"]';
    for (let i = 0; i < 100; i++) {
      if (
        pane.sidenav.container?.querySelector(selector) &&
        ZoteroAPI.getActivePdfReaderContext()?.pdfViewer.getPageView(0)?.pdfPage
      )
        break;
      await Zotero.Promise.delay(50);
    }
    assert.isFalse(pane.collapsed);
    assert.isOk(pane.sidenav.container.querySelector(selector));
    const context = ZoteroAPI.getActivePdfReaderContext();
    assert.isOk(context);
    assert.include(
      await ZoteroAPI.getPaperContentWithPages(context.pdfViewer),
      "MarginaliaPDFSample",
    );
    reader.close();
    await paper.eraseTx();
  });
});
