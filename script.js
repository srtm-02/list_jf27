const STORAGE_KEY = "jumpfesta_shopping_list_v2";

// JF公式ショップ 全114件カタログデータ
const CATALOG_ITEMS = [
  { id: "jf-1", series: "カグラバチ", name: "『カグラバチ』缶バッジ付きＴシャツ", price: 4180, limit: 2, tag: "JF限定", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-2", series: "SAKAMOTO DAYS", name: "『SAKAMOTO DAYS』缶バッジ付きTシャツ", price: 4180, limit: 2, tag: "JF限定", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-3", series: "魔男のイチ", name: "『魔男のイチ』缶バッジ付きTシャツ", price: 4180, limit: 2, tag: "JF限定", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-4", series: "ONE PIECE", name: "『ONE PIECE』缶バッジ付きTシャツ", price: 4180, limit: 2, tag: "JF限定", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-5", series: "銀魂", name: "『銀魂．』坂田銀時 つままれ3個セット [JF限定 つままれ付き]", price: 2970, limit: 2, tag: "JF限定", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-6", series: "NARUTO-ナルト- 疾風伝", name: "『NARUTO-ナルト- 疾風伝』ナルト＆ミナト つままれ3個セット [JF限定 ナルト幼少期つままれ付き]", price: 2970, limit: 2, tag: "JF限定", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-7", series: "NARUTO-ナルト- 疾風伝", name: "『NARUTO-ナルト- 疾風伝』サスケ＆イタチ つままれ3個セット [JF限定 サスケ幼少期つままれ付き]", price: 2970, limit: 2, tag: "JF限定", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-8", series: "僕のヒーローアカデミア", name: "アニメ『僕のヒーローアカデミア』 緑谷出久 つままれ3個セット [JF限定 緑谷幼少期Ver.つままれ付き]", price: 2970, limit: 2, tag: "JF限定", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-9", series: "遊☆戯☆王", name: "遊戯王オフィシャルカードゲーム デュエルモンスターズ PREMIUM PACK 2027", price: 2530, limit: 12, tag: "JF限定 / ランダム", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-10", series: "週刊少年ジャンプ", name: "ジャンプフェスタに行ってきました。チョコインクッキー 特製ステッカー付き (全9種/ランダム1種入り)", price: 1300, limit: 2, tag: "JF先行 / ランダム", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-11", series: "週刊少年ジャンプ", name: "「週刊少年ジャンプ」名刺カードコレクション 第6弾 (全54種/ランダム3種入り)", price: 440, limit: 10, tag: "JF先行 / ランダム", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-12", series: "あかね噺", name: "『あかね噺』クリアファイル", price: 550, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-13", series: "あかね噺", name: "『あかね噺』フレークシール", price: 1100, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-14", series: "あかね噺", name: "『あかね噺』てぬぐい", price: 1980, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-15", series: "アニマルシグナル", name: "『アニマルシグナル』アクリルフィギュア", price: 1100, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-16", series: "UNDER DOCTOR", name: "『UNDER DOCTOR』アクリルフィギュア", price: 1100, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-17", series: "ウィッチウォッチ", name: "『ウィッチウォッチ』クリアファイル", price: 550, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-18", series: "ウィッチウォッチ", name: "『ウィッチウォッチ』グラピックらくがき帳", price: 1760, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-19", series: "ウィッチウォッチ", name: "『ウィッチウォッチ』チャーム付き合皮マルチケース", price: 1980, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-20", series: "ウラのレポート", name: "『ウラのレポート』アクリルフィギュア", price: 1100, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-21", series: "悪祓士のキヨシくん", name: "『悪祓士のキヨシくん』クリアファイル", price: 550, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-22", series: "悪祓士のキヨシくん", name: "『悪祓士のキヨシくん』マーブルアクリルキーホルダー", price: 880, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-23", series: "カグラバチ", name: "『カグラバチ』チケット型アクリルキーホルダー", price: 1540, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-24", series: "カグラバチ", name: "『カグラバチ』フルカラーアートボード", price: 3850, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-25", series: "カグラバチ", name: "『カグラバチ』PHOTO BOOK(箔押しポストカード3枚付き)", price: 1320, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-26", series: "カグラバチ", name: "『カグラバチ』コレクション缶バッジ 第1弾 (全14種/ランダム1種入り)", price: 660, limit: 10, tag: "JF先行 / ランダム", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-27", series: "カグラバチ", name: "『カグラバチ』ランチトートバッグ", price: 3300, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-28", series: "カグラバチ", name: "『カグラバチ』のるキャラマスコットⓇ2体セット 座村清市&座村イヲリ", price: 3300, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-29", series: "カグラバチ", name: "『カグラバチ』のるキャラマスコットⓇ2体セット 漆羽洋児&巳坂奈ツ基", price: 3300, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-30", series: "家庭教師ヒットマンREBORN!", name: "『家庭教師ヒットマンREBORN!』箔入りアクリルカード4枚セット", price: 3520, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-31", series: "家庭教師ヒットマンREBORN!", name: "『家庭教師ヒットマンREBORN!』ステッカー4枚セット(紙製ファイル付き)", price: 2640, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-32", series: "家庭教師ヒットマンREBORN!", name: "『家庭教師ヒットマンREBORN!』チャーム付き合皮マルチケース", price: 1980, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-33", series: "カノンマスター", name: "『カノンマスター』アクリルフィギュア", price: 1100, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-34", series: "鬼滅の刃", name: "『鬼滅の刃』お守りステッカーコレクション 第1弾 (全16種/ランダム2種入り)", price: 880, limit: 10, tag: "JF先行 / ランダム", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-35", series: "鬼滅の刃", name: "『鬼滅の刃』冨岡義勇の「俺は嫌われてない」メモ", price: 1980, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-36", series: "銀魂", name: "『銀魂』スクエアステッカーコレクション 第1弾 (全40種/ランダム4種入り)", price: 880, limit: 10, tag: "JF先行 / ランダム", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-37", series: "銀魂", name: "『銀魂』アクリルプレートコレクション 第1弾 (全6種/ランダム1種入り)", price: 1100, limit: 10, tag: "JF先行 / ランダム", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-38", series: "銀魂", name: "『銀魂』ランチトートバッグ", price: 3300, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-39", series: "グレイキースの魔界語訳録", name: "『グレイキースの魔界語訳録』アクリルフィギュア", price: 1100, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-40", series: "SAKAMOTO DAYS", name: "『SAKAMOTO DAYS』チケット型アクリルキーホルダー", price: 1540, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-41", series: "SAKAMOTO DAYS", name: "『SAKAMOTO DAYS』メタリッククリアファイル", price: 770, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-42", series: "SAKAMOTO DAYS", name: "『SAKAMOTO DAYS』オーロラアルカナカード&ステッカーコレクション 第1弾 (全10組/ランダム1組入り)", price: 1320, limit: 10, tag: "JF先行 / ランダム", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-43", series: "SAKAMOTO DAYS", name: "『SAKAMOTO DAYS』絵札缶バッジコレクション 第1弾 (全15種/ランダム1種入り)", price: 550, limit: 10, tag: "JF先行 / ランダム", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-44", series: "SAKAMOTO DAYS", name: "『SAKAMOTO DAYS』アクリルプレートコレクション 第1弾 (全6種/ランダム1種入り)", price: 1100, limit: 10, tag: "JF先行 / ランダム", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-45", series: "SAKAMOTO DAYS", name: "『SAKAMOTO DAYS』ポジティブタオル 神々廻", price: 1650, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-46", series: "SAKAMOTO DAYS", name: "『SAKAMOTO DAYS』RetiredTシャツ Mサイズ", price: 6600, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-47", series: "SAKAMOTO DAYS", name: "『SAKAMOTO DAYS』RetiredTシャツ Lサイズ", price: 6600, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-48", series: "SAKAMOTO DAYS", name: "『SAKAMOTO DAYS』RetiredTシャツ XLサイズ", price: 6600, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-49", series: "さむわんへるつ", name: "『さむわんへるつ』クリアファイル", price: 550, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-50", series: "さむわんへるつ", name: "『さむわんへるつ』4CUTキーホルダー 水尾海月", price: 990, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-51", series: "さむわんへるつ", name: "『さむわんへるつ』アクリルキャラコレクション 第1弾 (全10種/ランダム1種入り)", price: 550, limit: 10, tag: "JF先行 / ランダム", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-52", series: "さむわんへるつ", name: "『さむわんへるつ』のるキャラマスコットⓇ2体セット 水尾海月&梟森未明", price: 3300, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-53", series: "しのびごと", name: "『しのびごと』クリアファイル", price: 550, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-54", series: "しのびごと", name: "『しのびごと』マーブルアクリルキーホルダー", price: 880, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-55", series: "呪術廻戦", name: "『呪術廻戦』パブミラー風アクリルステッカーコレクション 第1弾 (全9種/ランダム1種入り)", price: 770, limit: 10, tag: "JF先行 / ランダム", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-56", series: "呪術廻戦", name: "『呪術廻戦』4CUTキーホルダーコレクション 第1弾 (全8種/ランダム1種入り)", price: 990, limit: 10, tag: "JF先行 / ランダム", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-57", series: "呪術廻戦", name: "『呪術廻戦』4CUTキーホルダーコレクション 第2弾 懐玉・玉折 (全8種/ランダム1種入り)", price: 990, limit: 10, tag: "JF先行 / ランダム", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-58", series: "呪術廻戦 / 呪術廻戦≡", name: "『呪術廻戦』&『呪術廻戦≡』箔押しトランプ", price: 2750, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-59", series: "NARUTO-ナルト-", name: "『NARUTO-ナルト-』扉絵ポストカードコレクション 第1弾 (全12種/ランダム1種入り)", price: 440, limit: 10, tag: "JF先行 / ランダム", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-60", series: "NARUTO-ナルト-", name: "『NARUTO-ナルト-』ポジティブタオル うずまきナルト", price: 1650, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-61", series: "2年B組 勇者デストロイヤーず", name: "『2年B組 勇者デストロイヤーず』アクリルフィギュア", price: 1100, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-62", series: "鵺の陰陽師", name: "『鵺の陰陽師』クリアファイル", price: 550, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-63", series: "鵺の陰陽師", name: "『鵺の陰陽師』名場面ジオラマフィギュア", price: 1100, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-64", series: "ハイキュー!!", name: "『ハイキュー!!』影山飛雄の「コート上の王様」キーホルダー3個セット", price: 2200, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-65", series: "ハイキュー!!", name: "『ハイキュー!!』BIGストラップコレクション 第1弾 (全6種/ランダム1種入り)", price: 990, limit: 10, tag: "JF先行 / ランダム", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-66", series: "ハイキュー!!", name: "『ハイキュー!!』ポジティブタオル 黒尾鉄朗", price: 1650, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-67", series: "ハイキュー!!", name: "『ハイキュー!!』ポジティブタオル 宮侑", price: 1650, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-68", series: "HAL FORMULA", name: "『HAL FORMULA』アクリルフィギュア", price: 1100, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-69", series: "HUNTER×HUNTER", name: "『HUNTER×HUNTER』キャンバス缶バッジコレクション 第1弾 (全12種/ランダム1種入り)", price: 660, limit: 10, tag: "JF先行 / ランダム", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-70", series: "HUNTER×HUNTER", name: "『HUNTER×HUNTER』名言アクリルバッジコレクション 第1弾 (全11種/ランダム1種入り)", price: 770, limit: 10, tag: "JF先行 / ランダム", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-71", series: "HUNTER×HUNTER", name: "『HUNTER×HUNTER』DOORアクリルスタンド 試しの門", price: 2750, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-72", series: "BLEACH", name: "『BLEACH』アートコースターⓇ 第2弾 (全45種/ランダム5種入り)", price: 660, limit: 10, tag: "JF先行 / ランダム", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-73", series: "BLEACH", name: "『BLEACH』アートコースターⓇ 第2弾 全種セット (全45種&特典3種/計48種入り)", price: 5940, limit: 1, tag: "JF先行 / 全種セット", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-74", series: "BLEACH", name: "『BLEACH』蓄光アクリルキーホルダー 涅マユリ", price: 880, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-75", series: "BLEACH", name: "『BLEACH』BIGストラップコレクション 第1弾 (全6種/ランダム1種入り)", price: 990, limit: 10, tag: "JF先行 / ランダム", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-76", series: "僕とロボコ", name: "『僕とロボコ』顔面BIGフレークシールセット", price: 1650, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-77", series: "僕とロボコ", name: "『僕とロボコ』カラビナ付きペットボトルホルダー", price: 2420, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-78", series: "僕のヒーローアカデミア", name: "『僕のヒーローアカデミア』フルカラーBIGアートボード", price: 13200, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-79", series: "僕のヒーローアカデミア", name: "『僕のヒーローアカデミア』オーロラアルカナカード&ステッカーコレクション 第1弾 (全10組/ランダム1組入り)", price: 1320, limit: 10, tag: "JF先行 / ランダム", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-80", series: "僕のヒーローアカデミア", name: "『僕のヒーローアカデミア』メンズノンノの全サ第五弾Tシャツ ミニキーホルダー", price: 1100, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-81", series: "魔男のイチ", name: "『魔男のイチ』チケット型アクリルキーホルダー", price: 1540, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-82", series: "魔男のイチ", name: "『魔男のイチ』フルカラーアートボード", price: 3850, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-83", series: "魔男のイチ", name: "『魔男のイチ』アートコースターⓇ 第1弾 (全45種/ランダム5種入り)", price: 660, limit: 10, tag: "JF先行 / ランダム", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-84", series: "魔男のイチ", name: "『魔男のイチ』アートコースターⓇ 第1弾 全種セット (全45種&特典3種/計48種入り)", price: 5940, limit: 1, tag: "JF先行 / 全種セット", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-85", series: "魔男のイチ", name: "『魔男のイチ』アクリルキーホルダーセット", price: 3300, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-86", series: "魔男のイチ", name: "『魔男のイチ』アクリルミラーマグネットコレクション 第1弾 (全9種/ランダム1種入り)", price: 880, limit: 10, tag: "JF先行 / ランダム", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-87", series: "魔男のイチ", name: "『魔男のイチ』のるキャラマスコットⓇ デスカラス", price: 1650, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-88", series: "魔男のイチ", name: "『魔男のイチ』のるキャラマスコットⓇ 反世界の魔法", price: 1650, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-89", series: "ルリドラゴン", name: "『ルリドラゴン』青箔ポストカード3種セット", price: 1320, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-90", series: "ルリドラゴン", name: "『ルリドラゴン』4CUTキーホルダー 青木ルリ", price: 990, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-91", series: "ロクのおかしな家", name: "『ロクのおかしな家』アクリルフィギュア", price: 1100, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-92", series: "ONE PIECE", name: "『ONE PIECE』チケット型アクリルキーホルダー", price: 1540, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-93", series: "ONE PIECE", name: "『ONE PIECE』メタリッククリアファイル", price: 770, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-94", series: "ONE PIECE", name: "『ONE PIECE』フルカラーBIGアートボード", price: 13200, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-95", series: "ONE PIECE", name: "『ONE PIECE』キャンバス缶バッジコレクション 第1弾 (全12種/ランダム1種入り)", price: 660, limit: 10, tag: "JF先行 / ランダム", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-96", series: "ONE PIECE", name: "『ONE PIECE』パブミラー風アクリルステッカーコレクション 第1弾 (全10種/ランダム1種入り)", price: 770, limit: 10, tag: "JF先行 / ランダム", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-97", series: "ONE PIECE", name: "『ONE PIECE』蓄光アクリルキーホルダー", price: 880, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-98", series: "ONE PIECE", name: "『ONE PIECE』ステンドグラス風キーホルダーコレクション 第1弾 (全5種/ランダム1種入り)", price: 1540, limit: 10, tag: "JF先行 / ランダム", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-99", series: "ONE PIECE", name: "『ONE PIECE』スタンディングメタルクリップコレクション 第1弾 (全8種/ランダム1種入り)", price: 1320, limit: 10, tag: "JF先行 / ランダム", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-100", series: "ONE PIECE", name: "『ONE PIECE』ランチトートバッグ", price: 3300, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-101", series: "サンキューピッチ", name: "『サンキューピッチ』シールセット", price: 1100, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-102", series: "ふつうの軽音部", name: "『ふつうの軽音部』Tシャツ Mサイズ", price: 6600, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-103", series: "ふつうの軽音部", name: "『ふつうの軽音部』Tシャツ Lサイズ", price: 6600, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-104", series: "ふつうの軽音部", name: "『ふつうの軽音部』Tシャツ XLサイズ", price: 6600, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-105", series: "忘却バッテリー", name: "『忘却バッテリー』丸型メタルキーホルダーコレクション 第1弾 (全10種/ランダム1種入り)", price: 990, limit: 10, tag: "JF先行 / ランダム", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-106", series: "遊☆戯☆王", name: "『遊☆戯☆王』プレイマット", price: 2200, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-107", series: "極楽街", name: "『極楽街』ステッカー4枚セット(紙製ファイル付き)", price: 2640, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-108", series: "極楽街", name: "『極楽街』のるキャラマスコットⓇ2体セット 黄泉&夜", price: 3300, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-109", series: "ファントムバスターズ", name: "『ファントムバスターズ』アクリルフィギュアコレクション 第1弾 (全10種/ランダム1種入り)", price: 880, limit: 10, tag: "JF先行 / ランダム", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-110", series: "ジョジョの奇妙な冒険 Part2 戦闘潮流", name: "『ジョジョの奇妙な冒険 Part2 戦闘潮流』ポジティブタオル ジョセフ・ジョースター", price: 1650, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-111", series: "ジョジョの奇妙な冒険 Part9 The JOJOLands", name: "『ジョジョの奇妙な冒険 Part9 The JOJOLands』Tシャツ Mサイズ", price: 6600, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-112", series: "ジョジョの奇妙な冒険 Part9 The JOJOLands", name: "『ジョジョの奇妙な冒険 Part9 The JOJOLands』Tシャツ Lサイズ", price: 6600, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-113", series: "ジョジョの奇妙な冒険 Part9 The JOJOLands", name: "『ジョジョの奇妙な冒険 Part9 The JOJOLands』Tシャツ XLサイズ", price: 6600, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" },
  { id: "jf-114", series: "ONE PIECE", name: "『ONE PIECE』LUFFY’s WEEKLY SHONEN JUMP -LOGOTYPE-", price: 1320, limit: 2, tag: "JF先行", url: "https://www.jumpfesta.com/market/shop/" }
];

let myItems = loadItems();
let currentView = "shop";
let selectedTag = "all";

function loadItems() {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : [];
}

function saveItems() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(myItems));
}

// 商品名からアイテム種別アイコン＆ラベルを自動判定
function getItemVisual(name) {
  if (/Tシャツ|Ｔシャツ/.test(name)) return { icon: "👕", label: "APPAREL" };
  if (/タオル|てぬぐい/.test(name)) return { icon: "🧣", label: "TOWEL" };
  if (/トートバッグ|マルチケース|ホルダー/.test(name)) return { icon: "👜", label: "BAG / CASE" };
  if (/缶バッジ/.test(name)) return { icon: "🔘", label: "CAN BADGE" };
  if (/アクリル|ジオラマ/.test(name)) return { icon: "✨", label: "ACRYLIC" };
  if (/キーホルダー|ストラップ|つままれ|クリップ/.test(name)) return { icon: "🔑", label: "KEYHOLDER" };
  if (/クリアファイル|らくがき帳|メモ|BOOK/.test(name)) return { icon: "📁", label: "STATIONERY" };
  if (/ステッカー|シール|ポストカード|カード|コースター|トランプ/.test(name)) return { icon: "🃏", label: "CARD / STICKER" };
  if (/アートボード|プレイマット/.test(name)) return { icon: "🖼️", label: "ART / MAT" };
  if (/マスコット|LUFFY/.test(name)) return { icon: "🧸", label: "FIGURE / PLUSH" };
  if (/クッキー/.test(name)) return { icon: "🍪", label: "FOOD / GIFT" };
  return { icon: "🎁", label: "GOODS" };
}

function initCatalogFilter() {
  const select = document.getElementById("catalog-series-filter");
  const seriesList = [...new Set(CATALOG_ITEMS.map(item => item.series))];
  seriesList.forEach(series => {
    const opt = document.createElement("option");
    opt.value = series;
    opt.textContent = series;
    select.appendChild(opt);
  });
}

function switchView(view) {
  currentView = view;
  const shopView = document.getElementById("shop-view");
  const cartView = document.getElementById("cart-view");
  const floatingBtn = document.getElementById("floating-action-btn");

  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.view === view);
  });

  if (view === "shop") {
    shopView.classList.remove("hidden");
    cartView.classList.add("hidden");
    floatingBtn.textContent = "リストを見る →";
  } else {
    shopView.classList.add("hidden");
    cartView.classList.remove("hidden");
    floatingBtn.textContent = "← ショップに戻る";
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderCatalog() {
  const gridEl = document.getElementById("catalog-grid");
  const selectedSeries = document.getElementById("catalog-series-filter").value;
  const keyword = document.getElementById("catalog-search").value.trim().toLowerCase();

  const filtered = CATALOG_ITEMS.filter(item => {
    const matchSeries = selectedSeries === "all" || item.series === selectedSeries;
    const matchTag = selectedTag === "all" || (item.tag && item.tag.includes(selectedTag));
    const matchKeyword = !keyword ||
      item.name.toLowerCase().includes(keyword) ||
      item.series.toLowerCase().includes(keyword) ||
      (item.tag && item.tag.toLowerCase().includes(keyword));
    return matchSeries && matchTag && matchKeyword;
  });

  document.getElementById("result-count").textContent = `${filtered.length}件の商品`;
  gridEl.innerHTML = "";

  if (filtered.length === 0) {
    gridEl.innerHTML = `<div class="empty-state" style="grid-column: 1 / -1;">条件に一致する商品が見つかりませんでした</div>`;
    return;
  }

  filtered.forEach(catItem => {
    const existing = myItems.find(i => i.catalogId === catItem.id);
    const visual = getItemVisual(catItem.name);
    const isLimited = catItem.tag && catItem.tag.includes("JF限定");
    const isRandom = catItem.tag && catItem.tag.includes("ランダム");
    const theme = isLimited ? "limited" : isRandom ? "random" : "default";
    const isMax = existing && catItem.limit && existing.qty >= catItem.limit;

    const card = document.createElement("article");
    card.className = `product-card ${existing ? "in-cart" : ""}`;

    card.innerHTML = `
      <div class="product-thumb" data-theme="${theme}">
        <div class="thumb-top">
          ${catItem.tag ? `<span class="thumb-tag ${isLimited ? "limited" : ""}">${escapeHtml(catItem.tag)}</span>` : "<span></span>"}
          ${catItem.limit ? `<span class="thumb-limit">上限${catItem.limit}</span>` : ""}
        </div>
        <div class="thumb-center">
          <div class="thumb-icon">${visual.icon}</div>
          <div class="thumb-category">${visual.label}</div>
        </div>
      </div>
      <div class="product-body">
        <div class="product-series">${escapeHtml(catItem.series)}</div>
        <div class="product-title">${escapeHtml(catItem.name)}</div>
        <div class="product-price-row">
          <div class="product-price">¥${catItem.price.toLocaleString()} <small>税込</small></div>
        </div>
        <div class="card-action-slot"></div>
      </div>
    `;

    const actionSlot = card.querySelector(".card-action-slot");

    if (!existing) {
      const addBtn = document.createElement("button");
      addBtn.type = "button";
      addBtn.className = "card-add-btn";
      addBtn.textContent = "＋ カートに入れる";
      addBtn.addEventListener("click", () => addFromCatalog(catItem));
      actionSlot.appendChild(addBtn);
    } else {
      const stepper = document.createElement("div");
      stepper.className = "card-stepper";
      stepper.innerHTML = `
        <button type="button" class="step-minus" aria-label="減らす">−</button>
        <span>${existing.qty}点</span>
        <button type="button" class="step-plus" aria-label="増やす" ${isMax ? "disabled" : ""}>＋</button>
      `;
      stepper.querySelector(".step-minus").addEventListener("click", () => updateItemQty(existing.id, -1));
      stepper.querySelector(".step-plus").addEventListener("click", () => updateItemQty(existing.id, 1));
      actionSlot.appendChild(stepper);
    }

    gridEl.appendChild(card);
  });
}

function addFromCatalog(catItem) {
  const existing = myItems.find(i => i.catalogId === catItem.id);
  if (existing) {
    if (catItem.limit && existing.qty >= catItem.limit) return;
    existing.qty += 1;
  } else {
    myItems.push({
      id: Date.now() + Math.random(),
      catalogId: catItem.id,
      series: catItem.series,
      name: catItem.name,
      price: catItem.price,
      limit: catItem.limit || null,
      qty: 1,
      purchased: false,
      url: catItem.url || "https://www.jumpfesta.com/market/shop/"
    });
  }
  saveItems();
  renderAll();
}

function updateItemQty(itemId, delta) {
  const target = myItems.find(i => i.id === itemId);
  if (!target) return;

  const nextQty = target.qty + delta;
  if (nextQty <= 0) {
    myItems = myItems.filter(i => i.id !== itemId);
  } else {
    if (target.limit && nextQty > target.limit) return;
    target.qty = nextQty;
  }
  saveItems();
  renderAll();
}

function renderCart() {
  const listEl = document.getElementById("cart-list");
  const hidePurchased = document.getElementById("hide-purchased").checked;

  let totalCount = 0;
  let totalPrice = 0;

  myItems.forEach(item => {
    totalCount += item.qty;
    totalPrice += item.price * item.qty;
  });

  document.getElementById("total-count").textContent = totalCount.toLocaleString();
  document.getElementById("total-price").textContent = totalPrice.toLocaleString();
  document.getElementById("tab-badge").textContent = totalCount.toLocaleString();

  const visibleItems = myItems.filter(item => !(hidePurchased && item.purchased));
  listEl.innerHTML = "";

  if (visibleItems.length === 0) {
    listEl.innerHTML = `<div class="empty-state">リストに商品が入っていません。<br>「ショップ一覧」から欲しいグッズを選んでください。</div>`;
    return;
  }

  visibleItems.forEach(item => {
    const isMax = item.limit && item.qty >= item.limit;
    const row = document.createElement("div");
    row.className = `cart-item ${item.purchased ? "purchased" : ""}`;

    row.innerHTML = `
      <input type="checkbox" class="cart-check" ${item.purchased ? "checked" : ""}>
      <div class="cart-item-body">
        <div class="cart-item-series">${escapeHtml(item.series)}</div>
        <div class="cart-item-title">${escapeHtml(item.name)}</div>
        <div class="cart-item-bottom">
          <div class="cart-qty-box">
            <button type="button" class="c-minus">−</button>
            <span>${item.qty}個${item.limit ? ` / 上限${item.limit}` : ""}</span>
            <button type="button" class="c-plus" ${isMax ? "disabled" : ""}>＋</button>
          </div>
          <div class="cart-subtotal">¥${(item.price * item.qty).toLocaleString()}</div>
        </div>
      </div>
      <button type="button" class="cart-remove-btn" title="削除">削除</button>
    `;

    row.querySelector(".cart-check").addEventListener("change", (e) => {
      item.purchased = e.target.checked;
      saveItems();
      renderAll();
    });

    row.querySelector(".c-minus").addEventListener("click", () => updateItemQty(item.id, -1));
    row.querySelector(".c-plus").addEventListener("click", () => updateItemQty(item.id, 1));
    row.querySelector(".cart-remove-btn").addEventListener("click", () => {
      myItems = myItems.filter(i => i.id !== item.id);
      saveItems();
      renderAll();
    });

    listEl.appendChild(row);
  });
}

function renderAll() {
  renderCatalog();
  renderCart();
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// イベント設定
document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => switchView(btn.dataset.view));
});

document.getElementById("floating-action-btn").addEventListener("click", () => {
  switchView(currentView === "shop" ? "cart" : "shop");
});

document.getElementById("back-to-shop-btn").addEventListener("click", () => switchView("shop"));

document.querySelectorAll(".chip-btn").forEach(chip => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".chip-btn").forEach(c => c.classList.remove("active"));
    chip.classList.add("active");
    selectedTag = chip.dataset.tag;
    renderCatalog();
  });
});

document.getElementById("catalog-series-filter").addEventListener("change", renderCatalog);
document.getElementById("catalog-search").addEventListener("input", renderCatalog);
document.getElementById("hide-purchased").addEventListener("change", renderCart);

// 手動追加モーダル
const modal = document.getElementById("custom-modal");
document.getElementById("open-custom-modal").addEventListener("click", () => modal.classList.remove("hidden"));
document.getElementById("close-custom-modal").addEventListener("click", () => modal.classList.add("hidden"));
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.add("hidden");
});

document.getElementById("add-item-form").addEventListener("submit", (e) => {
  e.preventDefault();
  myItems.push({
    id: Date.now(),
    catalogId: null,
    series: document.getElementById("new-series").value.trim(),
    name: document.getElementById("new-name").value.trim(),
    price: Number(document.getElementById("new-price").value),
    limit: null,
    qty: Number(document.getElementById("new-qty").value),
    purchased: false,
    url: document.getElementById("new-url").value.trim()
  });
  saveItems();
  e.target.reset();
  document.getElementById("new-qty").value = 1;
  modal.classList.add("hidden");
  renderAll();
});

document.getElementById("reset-btn").addEventListener("click", () => {
  if (confirm("マイ買い物リストをすべて空にしますか？")) {
    myItems = [];
    saveItems();
    renderAll();
  }
});

initCatalogFilter();
renderAll();
