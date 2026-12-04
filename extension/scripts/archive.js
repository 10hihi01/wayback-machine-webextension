// archive.js
// do NOT use jQuery in this file

let gCloseClicked = false
let gArchiveClicked = false
let gShadowRoot
const ERROR_CODE_DIC = {
  400: '错误请求',
  401: '未授权',
  403: '禁止访问',
  404: '未找到',
  405: '方法不允许',
  406: '不可接受',
  407: '需要代理认证',
  408: '请求超时',
  410: '页面已不存在',
  429: '请求过多',
  451: '不可用',
  500: '服务器内部错误',
  502: '网关错误',
  503: '服务不可用',
  504: '网关超时',
  509: '超出带宽限制',
  520: '未知错误',
  521: '服务器已宕机',
  522: '连接超时',
  523: '无法访问源站',
  524: '发生超时',
  525: 'SSL 握手失败',
  526: 'SSL 证书无效',
  999: '服务器未找到'
}

// appending css to the popup
function appendStyle() {
  const url = chrome.runtime.getURL('css/archive.css')
  return `<link rel="stylesheet" type="text/css" href=${url}>`
}

// appending the actual dom of popup
function appendHTML(url, code) {
  const title = ((code < 999) ? code + ' ' : '') + (ERROR_CODE_DIC[code] || '错误')
  const close = chrome.runtime.getURL('images/close.svg')
  const logo = chrome.runtime.getURL('images/wayback-light.png')
  return `
    <div id="popup-container">
      <div id="title-txt">${title}</div>
      <img id="close-btn" src=${close}>
      <p>View a saved version courtesy of the</p>
      <img class="wm-logo" alt="Internet Archive Wayback Machine" src=${logo}>
      <a href=${url} id="archive-btn">View Archived Version</a>
    </div>`
}

function popupWayback(url, code) {
  // Using shadow DOM to encapsulate the popup
  const container = document.createElement('div')
  container.id = 'waybackmachine-container'
  gShadowRoot = container.attachShadow({ mode: 'open' })
  gShadowRoot.innerHTML = appendStyle() + appendHTML(url, code)
  document.body.insertAdjacentElement('beforeend', container)

  // Adding functionality to close and archive button
  gShadowRoot.querySelector('#close-btn')?.addEventListener('click', () => {
    gCloseClicked = true
    const popup = gShadowRoot.querySelector('#popup-container')
    if (popup) { popup.style.display = 'none' }
  })

  gShadowRoot.querySelector('#archive-btn')?.addEventListener('click', (e) => {
    gArchiveClicked = true
    // Work-around for myspace which hijacks the link
    if (window.location.hostname.indexOf('myspace.com') >= 0) {
      e.preventDefault()
      return false
    }
  })
}

// Polling for DOM update
function refreshWayback(url, code) {
  const container = document.querySelector('#waybackmachine-container')
  if (!gCloseClicked && !gArchiveClicked && !container) {
    popupWayback(url, code)
    setTimeout(() => { refreshWayback(url, code) }, 500)
  }
}

// Listens to SHOW_BANNER messages
chrome.runtime.onMessage.addListener(
  (request, sender, sendResponse) => {
    if (request.type === 'SHOW_BANNER' && request?.status_code && request?.wayback_url) {
      refreshWayback(request.wayback_url, request.status_code)
    }
  }
)
