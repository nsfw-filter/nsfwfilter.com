// Only what the demo runs: WebGL first, single-threaded WASM as the fallback,
// the same pair the extension uses. --ignore-annotations keeps the backends'
// flag and kernel registrations, which their sideEffects lists would let a
// bundler drop.
// tfjs-core's entry leaves out the tensor.op() methods the demo chains.
import "@tensorflow/tfjs-core/dist/public/chained_ops/register_all_chained_ops";
import "@tensorflow/tfjs-backend-webgl";
import { setWasmPaths } from "@tensorflow/tfjs-backend-wasm";
export { setWasmPaths };
export { loadGraphModel } from "@tensorflow/tfjs-converter";
export { browser, env, image, ready, setBackend, getBackend, tidy, engine } from "@tensorflow/tfjs-core";
