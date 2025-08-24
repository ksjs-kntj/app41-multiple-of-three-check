// ==================================================
// app41-multiple-checker / script.js
// 目的：入力した数が 2の倍数 / 3の倍数 / 両方 / どちらでもない を判定して表示する
// ルール：省略なし・アロー関数のみ・1行1役割・ステップごとにコメント
// 依存：#numInput, #btn, #status, #result
// ==================================================


/*---- DOM参照 ---------------------------*/
const numInputEl = document.getElementById('numInput');
const btnEl = document.getElementById('btn');
const statusMessgeEl = document.getElementById('status');
const resultMessageEl = document.getElementById('result');


/*---- 1) 入力取得 ---------------------------*/
// TODO: 入力文字列を取り出す関数を作る
const getInputTextFunc = () => {
  const getInputTextValue = numInputEl.value;
  return getInputTextValue;
};


/*---- 2) 入力チェック ---------------------------*/
// TODO: 空でないか / 数値に変換できるか / 有限数か をチェックする関数を作る
const inputCheckFunc = (getInputTextValue) => {
  // 1) 空文字チェック
  const inputTextFlag  = getInputTextValue !== "";
  
  if (!inputTextFlag) {
    resultMessageEl.textContent = "⚠️数値を入力してください。";
    return false; // 空なら止まる。
  }

  // 2) 数値変換して有限数かどうかチェック
  const NanFlag = Number.isFinite(Number(getInputTextValue));

  if (!NanFlag) {
    resultMessageEl.textContent = "⚠️数値を入力してください。";
    return false;
  }

  // 3) ここまで通ればOK
  return true;
};

/*---- 3) 数値化 ---------------------------*/
// TODO: 入力文字列を数値に変換する関数を作る
const toNumberFunc = (getInputTextValue) => {
  const numInputValue = Number(getInputTextValue);
  return numInputValue;
};

/*---- 4) 判定 ---------------------------*/
// TODO: 2の倍数か / 3の倍数か / 両方か / どちらでもないか を判定する関数を作る
const judgeFunc = (numInputValue) => {
  if ((numInputValue % 2) === 0 && (numInputValue % 3) !== 0) {
    judgeMessageValue = "❷の倍数です🥳";
  }

  if ((numInputValue % 2) !== 0 && (numInputValue % 3) === 0) {
    judgeMessageValue = "❸の倍数です🥳";
  }

  if ((numInputValue % 2) === 0 && (numInputValue % 3) === 0) {
    judgeMessageValue = "❷と❸の倍数です🥳";
  }

  if ((numInputValue % 2) !== 0 && (numInputValue % 3) !== 0) {
    judgeMessageValue = "どちらでもありません😭";
  }

  return judgeMessageValue;
};


/*---- 5) 表示 ---------------------------*/
// TODO: ステータスと判定結果を画面に反映する関数を作る
const renderFunc = (judgeMessageValue) => {
  statusMessgeEl.textContent = "✅ 判定が完了しました";
  resultMessageEl.textContent = judgeMessageValue;
};


/*---- メイン処理 ---------------------------*/
// TODO: 上記を順番に呼び出す関数を作る
const mainFunc = () => {

};


/*---- イベント登録 ---------------------------*/
// TODO: ボタンをクリックしたらメイン処理を実行する


/*
[DOM要素]HTML要素そのもの（document.getElementById で取得）
numInputEl => 入力ボックス
btnEl => 判定ボタン
statusMessgeEl => ステータスメッセージ
resultMessageEl => 結果表示

[自分で定義した関数]
getInputTextFunc => 入力文字列を取り出す関数
inputCheckFunc => 入力チェック
toNumberFunc => 数値化
judgeFunc => 判定
renderFunc => 表示
-
mainFunc => メイン処理

[処理の途中でだけ使う定数]
getInputTextValue => 入力文字列を代入
numInputValue => 数値化
judgeMessageValue => 一時的な判定結果

[判定]
inputTextFlag => 判定：入力されてる？
NanFlag => 判定NaN チェック
multipulFlag => 倍数かの判定


*/
