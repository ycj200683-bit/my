/* ============================================================
 * Python 运行器（基于 Pyodide，浏览器内执行，无需后端）
 * 暴露：window.PyRunner.load(onStatus), window.PyRunner.run(code) -> Promise<string>
 * ============================================================ */

window.PyRunner = (function () {
  let pyodide = null;
  let loading = null;

  async function load(onStatus) {
    if (pyodide) return pyodide;
    if (loading) return loading;

    onStatus && onStatus("loading", "Python: 加载中…");
    loading = (async () => {
      try {
        pyodide = await loadPyodide();
        // 预装常用纯 Python 库（numpy 在 Pyodide 中可用）
        await pyodide.loadPackage(["numpy"]);
        onStatus && onStatus("ready", "Python ✓ 就绪");
        return pyodide;
      } catch (e) {
        onStatus && onStatus("error", "Python: 加载失败（需联网）");
        loading = null;
        throw e;
      }
    })();
    return loading;
  }

  async function run(code) {
    if (!pyodide) await load();
    let output = "";

    // 捕获 stdout / stderr
    pyodide.setStdout({ batched: (s) => { output += s + "\n"; } });
    pyodide.setStderr({ batched: (s) => { output += s + "\n"; } });

    try {
      // runPythonAsync 支持顶层 await 与异步
      const result = await pyodide.runPythonAsync(code);
      if (result !== undefined) {
        // 表达式有返回值时也打印出来
        output += String(result) + "\n";
      }
      return { ok: true, output };
    } catch (err) {
      return { ok: false, output: output + String(err) };
    } finally {
      pyodide.setStdout({});
      pyodide.setStderr({});
    }
  }

  return { load, run };
})();
