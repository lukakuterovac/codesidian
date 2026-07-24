#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const vscodeTheme = JSON.parse(fs.readFileSync(
  path.join(__dirname, '../themes/vscode/Codesidian-color-theme.json'),
  'utf8'
));

const colors = vscodeTheme.colors;
const tokenColors = vscodeTheme.tokenColors;

const HEX6 = /^#[0-9a-f]{6}$/i;
const HEX8 = /^#[0-9a-f]{8}$/i;

function getColor(key, fallback = null) {
  const val = colors[key];
  if (!val) return fallback;
  const lower = val.toLowerCase();
  if (HEX6.test(lower) || HEX8.test(lower)) return lower;
  return fallback;
}

function scopeToZedSyntax() {
  const syntax = {};

  const scopeMap = [
    ['comment', 'comment'],
    ['comment.documentation', 'comment.document'],
    ['string', 'string'],
    ['string.regexp', 'string.special'],
    ['constant.numeric', 'number'],
    ['constant.language', 'constant'],
    ['constant.character', 'character'],
    ['constant.character.escape', 'escape'],
    ['keyword', 'keyword'],
    ['keyword.control', 'keyword.control'],
    ['keyword.operator', 'operator'],
    ['storage', 'storage'],
    ['entity.name.function', 'function'],
    ['entity.name.class', 'type'],
    ['entity.name.tag', 'tag'],
    ['entity.other.attribute-name', 'attribute'],
    ['variable', 'variable'],
    ['variable.parameter', 'variable.parameter'],
    ['variable.language', 'variable.special'],
    ['support.function', 'function.builtin'],
    ['support.type', 'type.builtin'],
    ['support.constant', 'constant.builtin'],
    ['punctuation', 'punctuation'],
    ['punctuation.definition.comment', 'punctuation.special'],
    ['punctuation.definition.tag', 'punctuation.bracket'],
    ['punctuation.terminator', 'punctuation.delimiter'],
    ['markup.heading', 'heading'],
    ['markup.bold', 'bold'],
    ['markup.italic', 'italic'],
    ['markup.inserted', 'string.inserted'],
    ['markup.deleted', 'string.deleted'],
    ['markup.changed', 'string.changed'],
    ['invalid.deprecated', 'warning'],
    ['invalid.illegal', 'error'],
  ];

  const cache = {};

  function match(scope) {
    if (cache[scope] !== undefined) return cache[scope];
    for (const tc of tokenColors) {
      const scopes = Array.isArray(tc.scope) ? tc.scope : [tc.scope];
      if (scopes.includes(scope)) {
        cache[scope] = tc;
        return tc;
      }
    }
    cache[scope] = null;
    return null;
  }

  for (const [vsScope, zedScope] of scopeMap) {
    const rule = match(vsScope);
    if (!rule) continue;
    const s = {};
    if (rule.settings.foreground) {
      const c = rule.settings.foreground.toLowerCase();
      if (HEX6.test(c)) s.color = c;
      else if (HEX8.test(c)) s.color = c;
    }
    if (rule.settings.fontStyle) {
      const parts = rule.settings.fontStyle.split(' ');
      if (parts.includes('italic')) s.font_style = 'italic';
      if (parts.includes('bold')) s.font_weight = 700;
    }
    if (Object.keys(s).length > 0) syntax[zedScope] = s;
  }

  return syntax;
}

const zedTheme = {
  $schema: "https://zed.dev/schema/themes/v0.2.0.json",
  name: "Zedsidian",
  author: "Luka Kuterovac",
  themes: [
    {
      name: "Zedsidian",
      appearance: "dark",
      style: {
        background: getColor('editor.background'),
        surface_background: getColor('sideBar.background'),
        elevated_surface_background: getColor('editorWidget.background'),
        panel_background: getColor('panel.background'),
        tab_bar_background: getColor('editorGroupHeader.tabsBackground'),
        tab_active_background: getColor('tab.activeBackground'),
        tab_inactive_background: getColor('tab.inactiveBackground'),
        tab_active_border: getColor('tab.activeBorderTop'),
        border: getColor('editorGroup.border'),
        border_variant: getColor('panel.border'),
        border_focused: getColor('focusBorder'),
        border_selected: getColor('tab.activeBorderTop'),
        border_disabled: getColor('input.border'),
        border_transparent: getColor('tab.unfocusedActiveBorder'),
        text: getColor('editor.foreground'),
        text_muted: getColor('editorLineNumber.foreground'),
        text_disabled: getColor('editorInlayHint.foreground'),
        text_placeholder: getColor('input.placeholderForeground'),
        text_accent: getColor('editorLink.activeForeground'),
        icon: getColor('activityBar.foreground'),
        icon_muted: getColor('sideBarSectionHeader.foreground'),
        icon_disabled: getColor('editorLineNumber.foreground'),
        icon_accent: getColor('activityBarBadge.background'),
        icon_placeholder: getColor('input.placeholderForeground'),
        element_background: getColor('button.background'),
        element_hover: getColor('button.hoverBackground'),
        element_active: getColor('button.secondaryHoverBackground'),
        element_selected: getColor('list.activeSelectionBackground'),
        element_disabled: getColor('button.secondaryBackground'),
        ghost_element_background: getColor('button.secondaryBackground'),
        ghost_element_hover: getColor('button.secondaryHoverBackground'),
        ghost_element_active: getColor('list.hoverBackground'),
        ghost_element_selected: getColor('list.activeSelectionBackground'),
        ghost_element_disabled: getColor('button.secondaryBackground'),
        accent: getColor('activityBarBadge.background'),
        accent_muted: getColor('progressBar.background'),
        success: getColor('gitDecoration.addedResourceForeground'),
        success_background: getColor('diffEditor.insertedTextBackground'),
        success_border: getColor('gitDecoration.addedResourceForeground'),
        warning: getColor('editorWarning.foreground'),
        warning_background: getColor('editorWarning.border'),
        warning_border: getColor('editorWarning.foreground'),
        error: getColor('editorError.foreground'),
        error_background: getColor('editorError.border'),
        error_border: getColor('editorError.foreground'),
        info: getColor('editorInfo.foreground', '#7f6df2'),
        info_background: getColor('inputValidation.infoBackground'),
        info_border: getColor('inputValidation.infoBorder'),
        hint: getColor('button.foreground'),
        hint_background: getColor('editorHoverWidget.background'),
        hint_border: getColor('editorHoverWidget.border'),
        conflict: getColor('merge.incomingContentBackground'),
        conflict_background: getColor('merge.incomingHeaderBackground'),
        conflict_border: getColor('merge.border'),
        created: getColor('gitDecoration.addedResourceForeground'),
        created_background: getColor('diffEditor.insertedTextBackground'),
        created_border: getColor('gitDecoration.addedResourceForeground'),
        deleted: getColor('gitDecoration.deletedResourceForeground'),
        deleted_background: getColor('diffEditor.removedTextBackground'),
        deleted_border: getColor('gitDecoration.deletedResourceForeground'),
        modified: getColor('gitDecoration.modifiedResourceForeground'),
        modified_background: getColor('editorOverviewRuler.modifiedForeground'),
        modified_border: getColor('gitDecoration.modifiedResourceForeground'),
        renamed: getColor('gitDecoration.renamedResourceForeground', '#7f6df2'),
        renamed_background: getColor('merge.currentHeaderBackground'),
        renamed_border: getColor('gitDecoration.renamedResourceForeground', '#7f6df2'),
        ignored: getColor('gitDecoration.ignoredResourceForeground'),
        ignored_background: getColor('list.inactiveSelectionBackground'),
        ignored_border: getColor('gitDecoration.ignoredResourceForeground'),
        hidden: getColor('list.deemphasizedForeground'),
        hidden_background: getColor('list.inactiveSelectionBackground'),
        hidden_border: getColor('list.deemphasizedForeground'),
        unreachable: getColor('list.deemphasizedForeground'),
        unreachable_background: getColor('editor.background'),
        unreachable_border: getColor('editorGroup.border'),
        predictive: getColor('editorSuggestWidget.highlightForeground'),
        predictive_background: getColor('editorSuggestWidget.selectedBackground'),
        predictive_border: getColor('editorSuggestWidget.border'),
        editor_background: getColor('editor.background'),
        editor_foreground: getColor('editor.foreground'),
        editor_gutter_background: getColor('editorGutter.background'),
        editor_active_line_background: getColor('editor.lineHighlightBackground'),
        editor_active_line_number: getColor('editorLineNumber.activeForeground'),
        editor_line_number: getColor('editorLineNumber.foreground'),
        editor_invisible: getColor('editorWhitespace.foreground'),
        editor_indent_guide: getColor('editorIndentGuide.background1'),
        editor_indent_guide_active: getColor('editorIndentGuide.activeBackground1'),
        editor_wrap_guide: getColor('editorRuler.foreground'),
        editor_selection_background: getColor('editor.selectionBackground'),
        editor_find_match_background: getColor('editor.findMatchBackground'),
        editor_find_match_highlight_background: getColor('editor.findMatchHighlightBackground'),
        editor_bracket_match_background: getColor('editorBracketMatch.background'),
        editor_bracket_match_border: getColor('editorBracketMatch.border'),
        editor_hover_widget_background: getColor('editorHoverWidget.background'),
        editor_hover_widget_border: getColor('editorHoverWidget.border'),
        editor_suggest_widget_background: getColor('editorSuggestWidget.background'),
        editor_suggest_widget_border: getColor('editorSuggestWidget.border'),
        editor_suggest_widget_foreground: getColor('editorSuggestWidget.foreground'),
        editor_suggest_widget_highlight_foreground: getColor('editorSuggestWidget.highlightForeground'),
        editor_suggest_widget_selected_background: getColor('editorSuggestWidget.selectedBackground'),
        terminal_background: getColor('terminal.background'),
        terminal_foreground: getColor('terminal.foreground'),
        terminal_bright_foreground: getColor('terminal.ansiBrightWhite'),
        terminal_dim_foreground: getColor('terminal.ansiBlack'),
        terminal_ansi_background: getColor('terminal.ansiBlack'),
        terminal_ansi_black: getColor('terminal.ansiBlack'),
        terminal_ansi_red: getColor('terminal.ansiRed'),
        terminal_ansi_green: getColor('terminal.ansiGreen'),
        terminal_ansi_yellow: getColor('terminal.ansiYellow'),
        terminal_ansi_blue: getColor('terminal.ansiBlue'),
        terminal_ansi_magenta: getColor('terminal.ansiMagenta'),
        terminal_ansi_cyan: getColor('terminal.ansiCyan'),
        terminal_ansi_white: getColor('terminal.ansiWhite'),
        terminal_ansi_bright_black: getColor('terminal.ansiBrightBlack'),
        terminal_ansi_bright_red: getColor('terminal.ansiBrightRed'),
        terminal_ansi_bright_green: getColor('terminal.ansiBrightGreen'),
        terminal_ansi_bright_yellow: getColor('terminal.ansiBrightYellow'),
        terminal_ansi_bright_blue: getColor('terminal.ansiBrightBlue'),
        terminal_ansi_bright_magenta: getColor('terminal.ansiBrightMagenta'),
        terminal_ansi_bright_cyan: getColor('terminal.ansiBrightCyan'),
        terminal_ansi_bright_white: getColor('terminal.ansiBrightWhite'),
        scrollbar_thumb_background: getColor('scrollbarSlider.background'),
        scrollbar_thumb_hover_background: getColor('scrollbarSlider.hoverBackground'),
        scrollbar_thumb_active_background: getColor('scrollbarSlider.activeBackground'),
        status_bar_background: getColor('statusBar.background'),
        title_bar_background: getColor('titleBar.activeBackground'),
        title_bar_inactive_background: getColor('titleBar.inactiveBackground'),
        pane_group_border: getColor('panel.border'),
        toolbar_background: getColor('titleBar.activeBackground'),
        drop_target_background: getColor('editorGroup.dropBackground'),
        search_match_background: getColor('editor.findMatchHighlightBackground'),
        editor_document_highlight_read_background: getColor('editor.wordHighlightBackground'),
        editor_document_highlight_write_background: getColor('editor.wordHighlightStrongBackground'),
        editor_document_highlight_bracket_background: getColor('editorBracketMatch.background'),
        panel_indent_guide: getColor('editorIndentGuide.background1'),
        panel_indent_guide_active: getColor('editorIndentGuide.activeBackground1'),
        accents: [
          getColor('terminal.ansiRed'),
          getColor('terminal.ansiGreen'),
          getColor('terminal.ansiYellow'),
          getColor('terminal.ansiBlue'),
          getColor('terminal.ansiMagenta'),
          getColor('terminal.ansiCyan'),
        ],
        syntax: scopeToZedSyntax(),
      },
    },
  ],
};

fs.writeFileSync(
  path.join(__dirname, '../themes/zed/Zedsidian.json'),
  JSON.stringify(zedTheme, null, 2) + '\n'
);

console.log('Zed theme written to themes/zed/Zedsidian.json');