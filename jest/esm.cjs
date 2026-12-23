// Jest 29 runs these tests as CommonJS. Compile the actual ESM dependency
// with the same TypeScript compiler as the action instead of mocking it.
const ts = require('typescript')

module.exports = {
  process(source) {
    const compilerOptions = {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022
    }
    return {code: ts.transpileModule(source, {compilerOptions}).outputText}
  }
}
