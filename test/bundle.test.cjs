const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const { runInNewContext } = require('node:vm');
const { EditorState } = require('@codemirror/state');
const { EditorView } = require('@codemirror/view');
const { parser } = require('@lezer/markdown');

test('the built MarkEdit bundle registers Markdown and editor extensions', () => {
  let extensions;
  let config;
  const allowedModules = new Set([
    '@codemirror/language',
    '@codemirror/state',
    '@codemirror/view',
  ]);

  const entry = readFileSync(join(__dirname, '../dist/markedit-highlight.js'), 'utf8');
  runInNewContext(entry, {
    require(name) {
      if (name === 'markedit-api') {
        return {
          MarkEdit: {
            addExtension: value => { extensions = value; },
            addMarkdownConfig: value => { config = value; },
          },
        };
      }
      assert.ok(allowedModules.has(name), `Unexpected host dependency: ${name}`);
      return require(name);
    },
  });

  assert.equal(extensions.length, 3);
  const markdown = parser.configure(config);
  const highlighted = markdown.parse('A ==highlighted phrase==.').topNode.firstChild.firstChild;
  assert.equal(highlighted.name, 'TextHighlight');
  assert.equal(highlighted.from, 2);
  assert.equal(highlighted.to, 24);
  assert.doesNotMatch(markdown.parse('A =plain phrase=.').toString(), /TextHighlight/);

  let state = EditorState.create({
    doc: 'phrase',
    selection: { anchor: 0, head: 6 },
    extensions,
  });
  const editor = {
    get state() { return state; },
    dispatch(spec) { state = state.update(spec).state; },
  };
  const [handler] = state.facet(EditorView.inputHandler);
  assert.equal(handler(editor, 0, 6, '='), true);
  assert.equal(state.doc.toString(), '=phrase=');
  assert.equal(handler(editor, 1, 7, '='), true);
  assert.equal(state.doc.toString(), '==phrase==');
});
