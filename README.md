# Tab Split Merger for Firefox
![Mozilla Add-on](https://img.shields.io/amo/users/%7B7f59e59d-6ece-4399-9c0d-b98d36c4db8c%7D)
![Mozilla Add-on](https://img.shields.io/amo/v/%7B7f59e59d-6ece-4399-9c0d-b98d36c4db8c%7D)
![Mozilla Add-on](https://img.shields.io/amo/stars/%7B7f59e59d-6ece-4399-9c0d-b98d36c4db8c%7D)

<p align="center">
    <img width="200px" height="200px" src="./icons/split.svg">
</p>

**Download Link: [Firefox Browser Add-Ons - Tab-Split-Merger](https://addons.mozilla.org/en-US/firefox/addon/tab-split-merger/)**

## Features :trophy:
### Main Features :tada:
* Split tabs into multiple windows
* Merge all windows
* Move windows to the left / right of the currently active tab into a new 
window

### Configuration Features :hammer:
* Choose whether or not pinned tabs will be repinned
* Configure when you will be prompted for confirmation when splitting tabs 
into windows

## Installation :wrench:
> In Firefox: Open the about:debugging page, click "This Firefox" (in newer 
versions of Firefox), click "Load Temporary Add-on".

Then navigate to the downloaded directory and select `manifest.json`.

[MDN: Your first extension](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/Your_first_WebExtension)

## Further information
Check out [docs :book:](docs/docs.md) and [known issues :interrobang:](#known-issues-interrobang).

## Known issues :interrobang:
Be aware, that if used together with different tab managing addons like 
"Tree Style Tab", there might be unexpected behavior.

If Firefox is configured to *Never remember history*, the extension won't 
work, because every window instance is handled as *private browsing*.

Github Actions is most likely to fail while publishing the latest version, 
because *web-ext* does not quite well support signing new versions of existing 
apps. Nonetheless it is going to be submitted to AMO for review.

## Contributing :bulb:
PRs are very welcome! :)

## Credits :moneybag:
Inspired by [jonathanKingston/merge-windows](https://github.com/jonathanKingston/merge-windows).  
Icon taken from [ICONFINDER](https://www.iconfinder.com/icons/3669388/call_ic_split_icon).
