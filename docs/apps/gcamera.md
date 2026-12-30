# Gcamera 紹介ページ

更新日: 2026-12-30

## 現在の構成

- 上部: スカイツリーの既存構図を活かした紹介画像。日英それぞれに、実スクショの操作UIを合成。写真プレビューは3:4。
- できること: グリッド切替・グリッド付き保存・Instagramを含む共有。
- 画面紹介: 2.7.1のストア用iPhoneスクショ5枚。見出しと順番はストアと同じ。日英切替対応。
- サポートとプライバシーポリシーの共通フッターを維持。

## 素材の出典

### 上部の紹介画像

`images/gcamera/hero-{ja,en}.jpg`。合成方法と検証内容は [../marketing/gcamera/README.md](../marketing/gcamera/README.md)。

旧 `screen-01-{ja,en}.jpg` は比較用に保持。現ページからは参照しない。

### ストア用スクショ

#### 2.7.1（現在使用、2026-12-30差し替え）

元ディレクトリ: Designフォルダの `Apps/Gcamera/AppStoreConnect/2.7.1/iphone/{ja,en-US}/`（`01-align` / `02-level` / `03-save-lines` / `04-swipe` / `05-square`）

Web用は `images/gcamera/2.7.1/store-01〜05-{ja,en}.jpg` へ660×1434px、JPEG品質85で縮小。写真・コピー・UIの配置は変更していない。画面内の線は、アプリの実装に合わせた合成。

#### 以前の3枚（現ページからは参照しない。比較用に保持）

元ディレクトリ: `/Users/STUDiO405/Development/iOS/App/Gcamera/output/app-store/upload/`

- 言語: `ja` / `en-US`
- `01-puddle-1206x2622.png`
- `02-sakura-bridge-1206x2622.png`
- `03-cat-square-1206x2622.png`

Web用は `images/gcamera/store-01〜03-{ja,en}.jpg` へ660×1434px、JPEG品質85で縮小。写真・コピー・UIの配置は変更せず、元素材も変更していない。iPad版と海のストアヘッダは今回のページには追加していない。

## Instagramの確認

`Gcamera+/preViewPhotoController.m` の `photoAppLink:` / `openInstagram:` を確認。Instagramが利用可能な場合のみ専用共有項目を追加し、写真のLocalIdentifierを付けてInstagramを開く。WebにはInstagramアプリのインストールが必要なことを明記。実機でのInstagram側の挙動は今回未検証。

## ローカルプレビュー

`python3 scripts/create-previews.py` → `preview/gcamera.html`。
CSS、JavaScript、画像を内包し、単体保存したファイルでも日英切替できる。公開サイトへの反映は未実施。

## 次回のストア更新で変更するURL

2026-11-14記録。App Store Connectで、各言語のサポートURLとマーケティングURLを更新する。

- [ ] 日本語のサポートURLを https://singo405.github.io/studio405-apps/support/?lang=ja に変更
- [ ] 英語のサポートURLを https://singo405.github.io/studio405-apps/support/?lang=en に変更
- [ ] 日本語のマーケティングURLを https://singo405.github.io/studio405-apps/gcamera/?lang=ja に変更
- [ ] 英語のマーケティングURLを https://singo405.github.io/studio405-apps/gcamera/?lang=en に変更
- [ ] 保存後、各URLと言語別の表示を確認
