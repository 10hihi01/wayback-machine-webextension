// settings.js

// from 'utils.js'
/*   global attachTooltip, openByWindowSetting, isSafari */

// from 'popup.js'
/*   global setupWaybackCount, goBackToMain */

// onload
$(function() {
  initSettings()
  setupPrivateMode()
  setupProxySetting()
  setupSettingsChange()
  setupPanelSwitch()
  setupHelpDocs()
  $('#exclude-urls-btn').click(showExcludeList)
  $('.back-btn').off('click').on('click', goBackToMain)
})

function initSettings() {
  chrome.storage.local.get(null, restoreSettings)
}

function restoreSettings(items) {
  // SPN
  $('#chk-screenshot').prop('checked', items.spn_screenshot)
  $('#chk-outlinks').prop('checked', items.spn_outlinks)
  // first panel
  $('#private-mode-setting').prop('checked', items.private_mode_setting)
  $('#not-found-setting').prop('checked', items.not_found_setting)
  $('#wm-count-setting').prop('checked', items.wm_count_setting)
  $('#fact-check-setting').prop('checked', items.fact_check_setting)
  $('#wiki-setting').prop('checked', items.wiki_setting)
  $('#amazon-setting').prop('checked', items.amazon_setting)
  $('#tvnews-setting').prop('checked', items.tvnews_setting)
  // second panel
  $('#auto-archive-setting').prop('checked', items.auto_archive_setting)
  $('#auto-archive-age').val(items.auto_archive_age || '99999')
  $('#auto-bookmark-setting').prop('checked', items.auto_bookmark_setting)
  $('#email-results-setting').prop('checked', items.email_results_setting)
  $('#my-archive-setting').prop('checked', items.my_archive_setting)
  $('#resource-list-setting').prop('checked', items.resource_list_setting)
  $('#notify-setting').prop('checked', items.notify_setting)
  $('#embed-popup-setting').prop('checked', items.embed_popup_setting)
  $('#proxy-setting').prop('checked', items.proxy_setting)
  $('#proxy-host').val(items.proxy_host || '')
  $('#proxy-port').val(items.proxy_port || '7890')
  $(`input[name=view-setting-input][value=${items.view_setting}]`).prop('checked', true)
  // update UI
  enableEmbedPopupSetting(items.not_found_setting)
  enableProxyFields(items.proxy_setting)
}

function saveSettings() {
  let settings = {
    // SPN
    spn_outlinks: $('#chk-outlinks').prop('checked'),
    spn_screenshot: $('#chk-screenshot').prop('checked'),
    // first panel
    private_mode_setting: $('#private-mode-setting').prop('checked'),
    not_found_setting: $('#not-found-setting').prop('checked'),
    wm_count_setting: $('#wm-count-setting').prop('checked'),
    fact_check_setting: $('#fact-check-setting').prop('checked'),
    wiki_setting: $('#wiki-setting').prop('checked'),
    amazon_setting: $('#amazon-setting').prop('checked'),
    tvnews_setting: $('#tvnews-setting').prop('checked'),
    // second panel
    auto_archive_setting: $('#auto-archive-setting').prop('checked'),
    auto_archive_age: $('#auto-archive-age').val(),
    auto_bookmark_setting: $('#auto-bookmark-setting').prop('checked'),
    email_results_setting: $('#email-results-setting').prop('checked'),
    my_archive_setting: $('#my-archive-setting').prop('checked'),
    resource_list_setting: $('#resource-list-setting').prop('checked'),
    notify_setting: $('#notify-setting').prop('checked'),
    embed_popup_setting: $('#embed-popup-setting').prop('checked'),
    proxy_setting: $('#proxy-setting').prop('checked'),
    proxy_host: ($('#proxy-host').val() || '').trim(),
    proxy_port: ($('#proxy-port').val() || '').trim(),
    view_setting: $('input[name=view-setting-input]:checked').val()
  }
  chrome.storage.local.set(settings)
}

// clears settings that should be clear when logged out.
function clearSettingsOnLogout() {
  $('.clear-on-logout').prop('checked', false)
  saveSettings()
}

// 代理设置：勾选后才能填写地址和端口。
function setupProxySetting() {
  $('#proxy-setting').change((e) => {
    enableProxyFields($(e.target).prop('checked'))
  })
  // 点击设置项其它位置也能切换开关，但点击输入框内不切换。
  $('#proxy-setting-box').on('click', (e) => {
    if ($(e.target).is('input, label, a, button')) { return }
    const checkbox = $('#proxy-setting')
    checkbox.prop('checked', !checkbox.prop('checked')).trigger('change')
  })
}

function enableProxyFields(flag) {
  $('#proxy-host, #proxy-port').attr('disabled', !flag)
}

function setupPrivateMode() {
  $('#private-mode-setting').change(onPrivateModeChange)
  $('.private-setting').change(onPrivateSettingChange)
}

// When Private Mode turned on, clear all private checkboxes and clear cached data.
function onPrivateModeChange(e) {
  if ($('#private-mode-setting').prop('checked') === true) {
    $('.private-setting').prop('checked', false).trigger('change')
    chrome.runtime.sendMessage({ message: 'clearCountCache' })
  }
}

// Turn off private mode if any private checkbox is set.
function onPrivateSettingChange(e) {
  if ($(e.target).prop('checked') === true) {
    $('#private-mode-setting').prop('checked', false)
  }
}

// Enable or disable setting when flag is true or false.
function enableEmbedPopupSetting(flag) {
  if (flag) {
    $('#embed-popup-setting').attr('disabled', false)
    $('#embed-popup-label').css('opacity', '1.0').css('cursor', '')
  } else {
    $('#embed-popup-setting').attr('disabled', true)
    $('#embed-popup-label').css('opacity', '0.66').css('cursor', 'not-allowed')
  }
}

// Save settings on change and other actions on particular settings.
function setupSettingsChange() {

  // save settings whenever one changes
  $('.saved-setting').change(saveSettings)

  // auto save page
  $('#auto-archive-age').change((e) => {
    $('#auto-archive-setting').prop('checked', true).trigger('change')
    e.target.blur()
  })

  // auto save bookmarks
  if (isSafari) {
    // Tried alternatives to test bookmarks support, but none worked out.
    // hide setting if bookmarks unsupported
    $('#auto-bookmark-label').hide()
  } else {
    // before setting Auto Save Bookmarks, check optional 'bookmarks' permission and popup request if not yet acquired.
    $('#auto-bookmark-setting').click((e) => {
      if ($(e.target).prop('checked') === true) {
        e.preventDefault()
        chrome.permissions.request({ permissions: ['bookmarks'] }, (granted) => {
          if (granted) {
            // Set checkmark and save it since it was prevented.
            // Permissions popup will cause main popup to disappear, preventing this code from running.
            // Fixed by saving auto_bookmark_setting to true in background.js when permission granted.
            $('#auto-bookmark-setting').prop('checked', true)
            saveSettings()
          }
        })
      }
    })
  }

  // notify setting
  // hide setting if notifications unsupported (e.g. Safari)
  if (!chrome.notifications) {
    $('#notify-label').hide()
  }

  // view setting
  $('#view-setting').click(switchTabWindow)
  $('#view-setting').children('input,label').click((e) => { e.stopPropagation() })

  // wayback count
  $('#wm-count-setting').change((e) => {
    // displays or clears the count badge, label, oldest and newest tooltips
    setupWaybackCount()
  })

  // 404 embed-popup-setting
  $('#not-found-setting').change((e) => {
    enableEmbedPopupSetting($(e.target).prop('checked') === true)
  })

  // resources
  $('#wiki-setting').change((e) => {
    if ($(e.target).prop('checked') === false) {
      $('#wiki-container').hide()
      chrome.runtime.sendMessage({ message: 'clearResource', settings: { wiki_setting: false } })
    }
  })
  $('#amazon-setting').change((e) => {
    if ($(e.target).prop('checked') === false) {
      $('#readbook-container').hide()
      chrome.runtime.sendMessage({ message: 'clearResource', settings: { amazon_setting: false } })
    }
  })
  $('#tvnews-setting').change((e) => {
    if ($(e.target).prop('checked') === false) {
      $('#tvnews-container').hide()
      chrome.runtime.sendMessage({ message: 'clearResource', settings: { tvnews_setting: false } })
    }
  })

  // context notices
  $('#fact-check-setting').change((e) => {
    if ($(e.target).prop('checked') === false) {
      $('#fact-check-container').hide()
      chrome.runtime.sendMessage({ message: 'clearFactCheck' })
    }
  })
}

function showExcludeList() {
  openByWindowSetting(chrome.runtime.getURL('exclude-list.html'), 'windows')
}

// Prepares the top tab bar for switching between setting panels.
function setupPanelSwitch() {
  if (!$('#panel2-btn').hasClass('selected')) { $('#panel2-btn').addClass('selected') }
  $('#first-panel').hide()
  $('#panel1-btn').click(() => {
    $('#second-panel').hide()
    $('#first-panel').show()
    if (!$('#panel1-btn').hasClass('selected')) { $('#panel1-btn').addClass('selected') }
    if ($('#panel2-btn').hasClass('selected')) { $('#panel2-btn').removeClass('selected') }
  })
  $('#panel2-btn').click(() => {
    $('#first-panel').hide()
    $('#second-panel').show()
    if (!$('#panel2-btn').hasClass('selected')) { $('#panel2-btn').addClass('selected') }
    if ($('#panel1-btn').hasClass('selected')) { $('#panel1-btn').removeClass('selected') }
  })
}

// Cycles the Tab/Window setting.
function switchTabWindow() {
  let idx = 0, inputs = $('input[name=view-setting-input]')
  for (let i = 0; i < inputs.length; i++) {
    if (inputs[i].checked) { idx = i }
  }
  let j = (idx + 1) % inputs.length // wrap around using mod
  $(inputs[j]).prop('checked', true).trigger('change')
}

function setupHelpDocs() {
  let docs = {
    // context tab
    'private-mode-setting': '不主动在本扩展与 Internet Archive 之间发起自动通信。',
    'not-found-setting': '当服务器返回 4xx 或 5xx 时，在 Wayback Machine 中检查是否有存档。',
    'wm-count-setting': '显示当前 URL 在 Wayback Machine 中的存档次数。',
    'fact-check-setting': '检查来自事实核查机构和原始网站的背景信息。',
    'wiki-setting': '检查维基百科条目中引用的 Internet Archive 图书与学术论文。',
    'amazon-setting': '检查亚马逊图书是否在 Internet Archive 中有可借阅版本。',
    'tvnews-setting': '访问选定的新闻网站时自动检查相关电视新闻片段。',
    // 代理
    'proxy-setting': '开启后只有本扩展访问 archive.org 和 hypothes.is 的请求会经下方填写的 HTTP 代理，其他网站仍然直连；关闭后恢复系统代理设置。',
    // general tab
    'auto-archive-setting': '对尚未存档到 Wayback Machine 的 URL 进行存档。',
    'auto-bookmark-setting': '收藏网站时进行存档（排除的 URL 除外）。',
    'email-results-setting': '通过邮件接收你捕获的 URL 列表报告。',
    'my-archive-setting': '选择“立即保存页面”时把 URL 加入我的网络存档。',
    'notify-setting': '关闭所有通知。',
    'resource-list-setting': '显示随“立即保存页面”一起存档的内嵌 URL。'
  }
  let labels = $('label')
  for (let i = 0; i < labels.length; i++) {
    let docFor = $(labels[i]).attr('for')
    if (docs[docFor]) {
      let tt = $('<div>').append($('<p>').text(docs[docFor]).attr({ 'class': 'setting-tip' }))[0].outerHTML
      let docBtn = $('<button>').addClass('btn-docs').text('i')
      $(labels[i]).append(attachTooltip(docBtn, tt, 'top'))
    }
  }
}

if (typeof module !== 'undefined') {
  module.exports = {
    clearSettingsOnLogout
  }
}
