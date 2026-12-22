# MakeFriend

ブラウザ上で会話相手を生成し、テキストチャットを楽しむための静的Webアプリケーションです。

ページを開いた時に生成したい相手の種類を入力すると、ブラウザ内で大規模言語モデル（LLM）を読み込みます。以降はチャット形式でメッセージを送信できます。

## 主な機能

- ページ読み込み時の相手タイプ入力
- WebGPUを使ったブラウザ内LLM推論
- タメ口で気軽に会話するシステムプロンプト
- Enterキーまたは送信ボタンによるメッセージ送信
- 会話履歴を保持したチャット
- 応答待ち中の入力欄と送信ボタンの無効化

## 動作要件

- WebGPUに対応したブラウザ
- ブラウザ上で利用できるインターネット接続
- CDN（jsDelivr）とHugging Faceモデルへアクセスできる環境

このプロジェクトはバックエンドサーバーやビルドツールを使用せず、ブラウザだけで動作します。

## 技術構成

- HTML / CSS / JavaScript
- ES Modules
- [Hugging Face Transformers.js](https://huggingface.co/docs/transformers.js)
- ONNX推論をブラウザ内で実行

使用モデルは `LiquidAI/LFM2.5-1.2B-JP-202606-ONNX` です。

## セットアップと起動

プロジェクトのルートで静的HTTPサーバーを起動します。

例として、Pythonが利用できる環境では次のコマンドを実行できます。

```bash
cd public
python -m http.server 8000
```

起動後、ブラウザで以下のURLを開きます。

```text
http://localhost:8000/
```

### VS Codeで起動する場合

Live Serverなどの静的サーバー拡張機能で `public/index.html` を開くか、ターミナルで起動してください。

静的サーバーはルートを `public` に設定する必要があります。

## 使い方

1. ページを開くと、生成したい相手の種類を入力するダイアログが表示されます。
2. 入力例:
   - `優しい友達`
   - `ゲーム仲間`
   - `頼れる先生`
3. 相手の生成が完了したら、チャット欄にメッセージを入力します。
4. 送信ボタンまたはEnterキーで送信します。

## ディレクトリ構成

```text
MakeFriend/
├── README.md
└── public/
    ├── index.html
    └── static/
        ├── css/
        │   ├── index.css
        │   └── styles.css
        └── js/
            ├── index.js
            └── lib/
                ├── chat.js
                ├── friend.js
                ├── memory.js
                └── random.js
```

## ファイルの役割

| ファイル | 内容 |
| --- | --- |
| `public/index.html` | 画面構造、チャット入力欄、応答表示領域 |
| `public/static/js/index.js` | 相手タイプの入力とチャット生成処理の開始 |
| `public/static/js/lib/chat.js` | 入力・送信・応答表示・相手とのやり取り |
| `public/static/js/lib/friend.js` | Transformers.jsパイプライン、LLM生成、会話履歴 |
| `public/static/js/lib/memory.js` | ユーザーとアシスタントの会話履歴管理 |
| `public/static/js/lib/random.js` | 応答前のランダムな待機時間を生成 |
| `public/static/css/styles.css` | 全体の配色と文字色 |
| `public/static/css/index.css` | 入力欄、ボタン、応答領域のレイアウト |

## モデルの読み込みについて

初回起動時はモデルのダウンロードとブラウザキャッシュへの保存を行うため、相手が生成されるまで時間がかかることがあります。

ブラウザの開発者ツールのコンソールに初期化状況や生成エラーが表示されます。WebGPUが利用できない場合や、モデルの読み込みに失敗した場合は、対応ブラウザやインターネット接続、ブラウザのWebGPU設定を確認してください。

## 補足

- 会話履歴は `Memory` クラスのメモリ上に保持され、ページを再読み込みするとリセットされます。
- 応答内容はブラウザ内で生成されます。
- 送信後から応答生成完了まで、ランダムに1〜3秒待機します。