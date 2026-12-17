# IgxGrid テンプレート機能を利用し、エディタを常に表示する

IgxGrid のセルに、`input` 要素や `select` 要素などのエディタを常に表示するサンプルです。
`igx-column` の下に `igxCell` ディレクティブを付けた `ng-template` を置き、その中に任意のコントロールを配置します。
IgxGrid の通常の編集機能は、編集状態と非編集状態を区別して保持しています。
そのため、テンプレート内のコントロールで値を変えたときは、`change` イベントで `cell.update()` を呼び、グリッドに変更を通知します。
「Product Name」列と同じ値をバインドした「Product Name2」列で、変更が反映されることを確認できます。

詳しい解説は、KB 記事「[IgxGrid テンプレート機能を利用し、エディタを常に表示する](https://kb.jp.infragistics.com/?p=7525)」を参照してください。

## ポイント

- [src/app/home/home.html](src/app/home/home.html): 「Product Name」「Position」「Design」列に、`igxCell` を付けた `ng-template` で `input` や `select` を配置し、`change` イベントを `updateCell` に結び付けています。
- [src/app/home/home.ts](src/app/home/home.ts): `updateCell` で `cell.update()` を呼んで、値の変更をグリッドに通知します。`customKeydown` では、Tab キーでエディタを持つセルにだけフォーカスを移します。
- [src/app/home/home.scss](src/app/home/home.scss): エディタの見た目と、編集しないセルの `pointer-events` を指定しています。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
