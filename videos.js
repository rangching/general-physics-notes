// ============================================================
//  影片連結（由 site_writeback.py 自動回寫，也可以手動改）
//  youtube ：影片 ID 或網址      short  ：直式重點版（Shorts）ID
//  duration：片長 "6:35"          sections：各小節開始秒數（數量＝小節數），null 用 content.js 預估
//  noVoice ：無旁白版 ID          mp4    ：自架 MP4（沒有 YouTube 時才用）
// ============================================================

window.SERIES_PLAYLIST = "https://www.youtube.com/playlist?list=PLC5Euxv4f_V8"; // 系列播放清單網址（公開或不公開後才填）
window.SERIES_TRAILER = "";  // 系列前導片 ID（延續型系列）

window.VIDEO_LINKS = {
  u01: { youtube: "ESFn6iDBSW8", mp4: "", duration: "14:53", sections: [0, 10, 92.1, 185.9, 287.4, 390.6, 488.9, 581.6, 696.7, 796.4], noVoice: "", short: "" },
  u02: { youtube: "HF3k0MDga3g", mp4: "", duration: "14:58", sections: [0, 10, 84.8, 165.1, 255.7, 349.5, 445.5, 605.7, 736.1, 838], noVoice: "", short: "" },
  u03: { youtube: "A62uWnlXj_U", mp4: "", duration: "14:52", sections: [0, 10, 90.6, 182.9, 283.3, 375.5, 481.5, 594.4, 719.1, 837.4], noVoice: "", short: "" },
  u04: { youtube: "zYz2dn2adL8", mp4: "", duration: "15:02", sections: [0, 10, 89.9, 185.1, 283.4, 386.5, 464.5, 589.3, 699, 837.1], noVoice: "", short: "" },
  u05: { youtube: "P5MYDQOFlnM", mp4: "", duration: "15:11", sections: [0, 10, 102.3, 204.9, 307.9, 417.6, 537.7, 645.4, 753.3, 852.9], noVoice: "", short: "" },
  u06: { youtube: "VZvysXsKl_g", mp4: "", duration: "14:42", sections: [0, 10, 82.9, 152.2, 233.7, 345.6, 432.2, 528.3, 684.6, 791.7], noVoice: "", short: "" },
  u07: { youtube: "zeGZiGa0Uc0", mp4: "", duration: "14:43", sections: [0, 10, 79.7, 162.4, 257.3, 353.8, 503.7, 605.8, 709.6, 809.3], noVoice: "", short: "" },
  u08: { youtube: "BK7y5m1SSgU", mp4: "", duration: "15:02", sections: [0, 10, 102.8, 202.5, 301.8, 400.1, 520, 626, 727.7, 852.3], noVoice: "", short: "" },
  u09: { youtube: "p1O0B7BGJ2g", mp4: "", duration: "15:04", sections: [0, 10, 97.9, 203.8, 305.9, 419.5, 518.8, 622.2, 738, 849.3], noVoice: "", short: "" },
  u10: { youtube: "-Dncu7bRpA8", mp4: "", duration: "15:12", sections: [0, 10, 89.5, 180, 275.5, 369.6, 502.2, 606, 703.7, 844], noVoice: "", short: "" },
  u11: { youtube: "QxJQ1KYzRWM", mp4: "", duration: "15:00", sections: [0, 10, 100.3, 194.3, 302.4, 408, 505.3, 634.6, 754.5, 841.6], noVoice: "", short: "" },
  u12: { youtube: "3uVbhGQuLCk", mp4: "", duration: "14:53", sections: [0, 10, 97.4, 196.8, 302.3, 407.8, 505.9, 629.9, 722.7, 827.9], noVoice: "", short: "" },
  u13: { youtube: "bRkGhik_bO4", mp4: "", duration: "15:01", sections: [0, 10, 91.9, 179.8, 295.6, 387.6, 504.3, 590.3, 681, 835.3], noVoice: "", short: "" },
  u14: { youtube: "FiZzqBhn_SQ", mp4: "", duration: "14:45", sections: [0, 10, 83.4, 161.9, 268.2, 350.2, 437.8, 542, 687.9, 815.6], noVoice: "", short: "" },
  u15: { youtube: "x9li3g_9664", mp4: "", duration: "14:36", sections: [0, 10, 88.6, 173.9, 283.7, 354.3, 456.8, 542.2, 688.8, 794.3], noVoice: "", short: "" },
  u16: { youtube: "qoLa02aTUjg", mp4: "", duration: "15:11", sections: [0, 10, 85.5, 175.5, 265, 375.9, 475.7, 610.3, 722.2, 838.9], noVoice: "", short: "" },
  u17: { youtube: "HVPToPljHls", mp4: "", duration: "15:06", sections: [0, 10, 77.5, 185.1, 294.9, 398.9, 496.2, 594.9, 692.1, 826.3], noVoice: "", short: "" },
  u18: { youtube: "nZ1KwmxSZjk", mp4: "", duration: "15:22", sections: [0, 10, 89.4, 184.7, 282.1, 380.7, 478.9, 633.7, 739, 853.9], noVoice: "", short: "" },
  u19: { youtube: "", mp4: "", duration: "", sections: null, noVoice: "", short: "" },
  u20: { youtube: "YcewlCaOoD0", mp4: "", duration: "14:57", sections: [0, 86.8, 170.6, 300.5, 385, 495.1, 593.3, 701.4, 827.3], noVoice: "", short: "" },
  u21: { youtube: "KcCtbRDslSI", mp4: "", duration: "14:57", sections: [0, 10, 80.2, 166.3, 270.5, 389.7, 512.5, 633.1, 706.3, 829.3], noVoice: "", short: "" },
  u22: { youtube: "N3P0-BuNQEM", mp4: "", duration: "15:28", sections: [0, 10, 85, 209.5, 317.3, 427.5, 534.5, 636.9, 741.4, 851.9], noVoice: "", short: "" },
  u23: { youtube: "qm1PhHt9hA0", mp4: "", duration: "15:03", sections: [0, 10, 99.2, 190.2, 284.2, 376.9, 475.9, 576.7, 696.5, 842.8], noVoice: "", short: "" },
  u24: { youtube: "lVG-5_IHyw0", mp4: "", duration: "14:59", sections: [0, 10, 73.4, 163.9, 280.1, 396.7, 491.8, 598.7, 710, 824.4], noVoice: "", short: "" },
  u25: { youtube: "j33Z-_Y92U4", mp4: "", duration: "14:41", sections: [0, 10, 85.2, 163.3, 246.2, 337.3, 471.7, 599.9, 687.2, 821.9], noVoice: "", short: "" },
  u26: { youtube: "jhTdkQULnAk", mp4: "", duration: "14:53", sections: [0, 10, 86.3, 195, 324.4, 417.1, 525, 619.8, 743.3, 833.3], noVoice: "", short: "" },
  u27: { youtube: "ZQ33mdsMgLU", mp4: "", duration: "14:45", sections: [0, 10, 67.8, 151.3, 242.1, 355.8, 482.9, 587.2, 706.1, 831.9], noVoice: "", short: "" },
  u28: { youtube: "I0fWNFQ8Jds", mp4: "", duration: "14:58", sections: [0, 10, 83.2, 186.7, 306, 395.6, 489.7, 627, 726.6, 832.2], noVoice: "", short: "" },
  u29: { youtube: "9OVTIYTBsxs", mp4: "", duration: "14:46", sections: [0, 10, 77.2, 161.7, 291.6, 377.5, 487.6, 578.1, 713.9, 827.3], noVoice: "", short: "" },
  u30: { youtube: "Rcl-FKRtdqw", mp4: "", duration: "14:41", sections: [0, 10, 84.3, 156.9, 258.8, 337.3, 457.8, 563.8, 692.2, 828.5], noVoice: "", short: "" },
  u31: { youtube: "P3U1bxLdK78", mp4: "", duration: "15:18", sections: [0, 10, 85.2, 186.6, 323.1, 423.1, 526.7, 639, 748.8, 859.4], noVoice: "", short: "" },
  u32: { youtube: "3fuNEKAsbxE", mp4: "", duration: "15:24", sections: [0, 10, 85.7, 183.5, 296.5, 382.7, 496.4, 623.2, 747.4, 865.8], noVoice: "", short: "" },
  u33: { youtube: "AsN1mfSE6fk", mp4: "", duration: "15:02", sections: [0, 10, 89.7, 175, 250.6, 388.1, 485.6, 574.8, 697.3, 826.4], noVoice: "", short: "" },
  u34: { youtube: "8akYhdANq7c", mp4: "", duration: "15:19", sections: [0, 10, 87.2, 205.8, 337, 408.3, 531.7, 634.8, 725.8, 852.1], noVoice: "", short: "" },
  u35: { youtube: "2KbsUrdNFIc", mp4: "", duration: "15:23", sections: [0, 10, 74.9, 172.2, 254.3, 373.3, 474.1, 569.2, 755.5, 860.7], noVoice: "", short: "" },
  u36: { youtube: "dWN5jwE9HaA", mp4: "", duration: "14:50", sections: [0, 10, 86.4, 175.8, 273.2, 383.1, 497.9, 576.8, 714, 833.8], noVoice: "", short: "" },
  u37: { youtube: "cLP2CodMZ0E", mp4: "", duration: "15:46", sections: [0, 10, 91.7, 214.7, 315.7, 427.2, 501.5, 601.3, 756.1, 884.7], noVoice: "", short: "" },
  u38: { youtube: "glBHByYqUXU", mp4: "", duration: "15:13", sections: [0, 10, 82.1, 166.9, 249.6, 361, 485.9, 599.5, 736.1, 851.2], noVoice: "", short: "" },
  u39: { youtube: "vaMkbENs8lk", mp4: "", duration: "15:21", sections: [0, 10, 85.1, 193.5, 303.5, 396.7, 483.7, 584, 700.4, 817.2], noVoice: "", short: "" }
};
