/* ==========================================================================
   NEON CHRONOS – Chronos-Karte (Canvas-Sammelkarte & PNG-Export, DE / EN)
   ========================================================================== */
(function (NC) {
  "use strict";

  const { MILESTONES, ACHIEVEMENTS } = NC.config;
  const { formatDateTime, formatDurationCompact, formatNumber } = NC.formatters;

  function tr(key, vars) {
    return NC.i18n ? NC.i18n.t(key, vars) : key;
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function renderChronosCard(canvas) {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = 1200;
    const H = 675;
    canvas.width = W;
    canvas.height = H;

    const cs = getComputedStyle(document.documentElement);
    const colBg = cs.getPropertyValue("--bg").trim() || "#050b0a";
    const colPanel1 = cs.getPropertyValue("--panel-grad-1").trim() || "#10251b";
    const colPanel2 = cs.getPropertyValue("--panel-grad-2").trim() || "#07110d";
    const colCard1 = cs.getPropertyValue("--card-grad-1").trim() || "#173527";
    const colCard2 = cs.getPropertyValue("--card-grad-2").trim() || "#0b1912";
    const colGreen = cs.getPropertyValue("--green").trim() || "#63ffae";
    const colCyan = cs.getPropertyValue("--cyan").trim() || "#45e8d0";
    const colGold = cs.getPropertyValue("--gold").trim() || "#d6bd78";
    const colWords = cs.getPropertyValue("--words").trim() || "#b1f8d4";
    const colMuted = cs.getPropertyValue("--muted").trim() || "#779487";

    const { count, startTimestamp, meta } = NC.state;
    const rank = NC.features.getCurrentRank(count);
    const rankLabel = NC.features.getRankName(rank);
    const unlockedMs = MILESTONES.filter(m => count >= m.target).length;
    const unlockedAch = Object.keys(meta.achievements).length;
    const caughtPatterns = meta.patternLog.filter(p => p.status === "caught").length;

    // 1. Hintergrund
    const bgGrad = ctx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, colPanel1);
    bgGrad.addColorStop(1, colBg);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // 2. Feines Neon-Grid
    ctx.strokeStyle = colGreen;
    ctx.globalAlpha = 0.055;
    ctx.lineWidth = 1;
    for (let x = 0; x < W; x += 40) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
    }
    for (let y = 0; y < H; y += 40) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // 3. Äußerer Rahmen
    roundRectPath(ctx, 28, 28, W - 56, H - 56, 26);
    const frameGrad = ctx.createLinearGradient(28, 28, W - 28, H - 28);
    frameGrad.addColorStop(0, colPanel1);
    frameGrad.addColorStop(1, colPanel2);
    ctx.fillStyle = frameGrad;
    ctx.fill();
    ctx.strokeStyle = colGreen;
    ctx.globalAlpha = 0.35;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.globalAlpha = 1;

    // Top Neon Accent Line
    const barGrad = ctx.createLinearGradient(120, 28, W - 120, 28);
    barGrad.addColorStop(0, "transparent");
    barGrad.addColorStop(0.5, colGreen);
    barGrad.addColorStop(1, "transparent");
    ctx.fillStyle = barGrad;
    ctx.fillRect(120, 28, W - 240, 3);

    // 4. Kopfzeile: Brand & Rang
    ctx.textAlign = "left";
    ctx.fillStyle = colGreen;
    ctx.font = "900 32px 'Segoe UI', Arial, sans-serif";
    ctx.fillText("◷  NEON CHRONOS", 68, 92);

    ctx.fillStyle = colMuted;
    ctx.font = "700 14px 'Segoe UI', Arial, sans-serif";
    ctx.fillText(tr("card_subtitle"), 70, 118);

    const rankText = `${rank.symbol}  ${rankLabel.toUpperCase()}`;
    ctx.font = "800 16px 'Segoe UI', Arial, sans-serif";
    const rankW = ctx.measureText(rankText).width + 36;
    roundRectPath(ctx, W - 68 - rankW, 60, rankW, 40, 20);
    ctx.fillStyle = "rgba(214, 189, 120, 0.14)";
    ctx.fill();
    ctx.strokeStyle = colGold;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = colGold;
    ctx.fillText(rankText, W - 68 - rankW + 18, 86);

    // 5. Zähler-Box in der Mitte
    roundRectPath(ctx, 68, 152, W - 136, 224, 20);
    const boxGrad = ctx.createLinearGradient(68, 152, W - 68, 376);
    boxGrad.addColorStop(0, colCard1);
    boxGrad.addColorStop(1, colCard2);
    ctx.fillStyle = boxGrad;
    ctx.fill();
    ctx.strokeStyle = colGreen;
    ctx.globalAlpha = 0.3;
    ctx.stroke();
    ctx.globalAlpha = 1;

    ctx.textAlign = "center";
    ctx.fillStyle = colGold;
    ctx.font = "800 15px 'Segoe UI', Arial, sans-serif";
    ctx.fillText(tr("card_since", { date: formatDateTime(startTimestamp) }), W / 2, 192);

    const formattedCount = formatNumber(count);
    let fontSize = 94;
    ctx.font = `900 ${fontSize}px Consolas, 'Courier New', monospace`;
    while (ctx.measureText(formattedCount).width > W - 210 && fontSize > 34) {
      fontSize -= 4;
      ctx.font = `900 ${fontSize}px Consolas, 'Courier New', monospace`;
    }
    ctx.save();
    ctx.shadowColor = colGreen;
    ctx.shadowBlur = 24;
    ctx.fillStyle = colGreen;
    ctx.fillText(formattedCount, W / 2, 294);
    ctx.restore();

    ctx.fillStyle = colCyan;
    ctx.font = "800 20px Consolas, 'Courier New', monospace";
    ctx.fillText(formatDurationCompact(count), W / 2, 344);

    // 6. 4 Statistik-Kacheln
    const cards = [
      { label: tr("card_stat_ms"), val: `${unlockedMs} / ${MILESTONES.length}` },
      { label: tr("card_stat_ach"), val: `${unlockedAch} / ${ACHIEVEMENTS.length}` },
      { label: tr("card_stat_pat"), val: tr("card_pat_total", { caught: caughtPatterns, total: meta.patternLog.length }) },
      { label: tr("card_stat_streak"), val: tr("card_streak_val", { cur: meta.stats.currentStreak, best: meta.stats.bestStreak }) }
    ];

    const gap = 18;
    const cardW = (W - 136 - gap * 3) / 4;
    const cardY = 406;
    const cardH = 104;

    cards.forEach((item, i) => {
      const x = 68 + i * (cardW + gap);
      roundRectPath(ctx, x, cardY, cardW, cardH, 14);
      ctx.fillStyle = colCard2;
      ctx.fill();
      ctx.strokeStyle = colGreen;
      ctx.globalAlpha = 0.22;
      ctx.stroke();
      ctx.globalAlpha = 1;

      ctx.textAlign = "left";
      ctx.fillStyle = colGold;
      ctx.font = "800 12px 'Segoe UI', Arial, sans-serif";
      ctx.fillText(item.label, x + 18, cardY + 34);

      ctx.fillStyle = colCyan;
      ctx.font = "900 22px Consolas, 'Courier New', monospace";
      ctx.fillText(item.val, x + 18, cardY + 74);
    });

    // 7. Letzter Zeitkapsel-Moment oder Motto
    ctx.textAlign = "left";
    const latestSnap = meta.snapshots[0];
    roundRectPath(ctx, 68, 534, W - 136, 62, 12);
    ctx.fillStyle = "rgba(0, 0, 0, 0.28)";
    ctx.fill();
    ctx.strokeStyle = colCyan;
    ctx.globalAlpha = 0.22;
    ctx.stroke();
    ctx.globalAlpha = 1;

    ctx.fillStyle = colGold;
    ctx.font = "800 11px 'Segoe UI', Arial, sans-serif";
    ctx.fillText(latestSnap ? tr("card_last_snap") : tr("card_signature"), 88, 558);

    ctx.fillStyle = colWords;
    ctx.font = "600 16px 'Segoe UI', Arial, sans-serif";
    const footerLine = latestSnap
      ? tr("card_snap_line", { note: latestSnap.note, val: formatNumber(BigInt(latestSnap.countStr)) })
      : tr("card_default_line");
    ctx.fillText(footerLine.slice(0, 96), 88, 583);

    // 8. Fußzeile
    ctx.fillStyle = colMuted;
    ctx.font = "700 12px Consolas, 'Courier New', monospace";
    ctx.fillText(tr("card_created_on", { date: formatDateTime(Date.now()) }), 70, 626);
    ctx.textAlign = "right";
    ctx.fillStyle = colGreen;
    ctx.fillText("NEON CHRONOS ∞", W - 70, 626);
    ctx.textAlign = "left";
  }

  function downloadChronosCard(canvas) {
    if (!canvas) return;
    renderChronosCard(canvas);
    const link = document.createElement("a");
    link.download = `neon-chronos-${NC.state.count.toString()}s.png`;
    link.href = canvas.toDataURL("image/png");
    document.body.appendChild(link);
    link.click();
    link.remove();

    NC.features.unlockAchievement("card_creator");
    if (NC.ui && NC.ui.showToast) {
      NC.ui.showToast({
        icon: "▣",
        kicker: tr("toast_card_kicker"),
        title: tr("toast_card_title"),
        desc: tr("toast_card_desc")
      });
    }
  }

  function renderWrappedCard(canvas) {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = 1200;
    const H = 675;
    canvas.width = W;
    canvas.height = H;

    const cs = getComputedStyle(document.documentElement);
    const colBg = cs.getPropertyValue("--bg").trim() || "#050b0a";
    const colPanel1 = cs.getPropertyValue("--panel-grad-1").trim() || "#10251b";
    const colPanel2 = cs.getPropertyValue("--panel-grad-2").trim() || "#07110d";
    const colCard2 = cs.getPropertyValue("--card-grad-2").trim() || "#0b1912";
    const colGreen = cs.getPropertyValue("--green").trim() || "#63ffae";
    const colCyan = cs.getPropertyValue("--cyan").trim() || "#45e8d0";
    const colGold = cs.getPropertyValue("--gold").trim() || "#d6bd78";
    const colMuted = cs.getPropertyValue("--muted").trim() || "#779487";

    const { count, meta } = NC.state;
    const rank = NC.features.getCurrentRank(count);
    const bgGrad = ctx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, colPanel1);
    bgGrad.addColorStop(1, colBg);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    roundRectPath(ctx, 28, 28, W - 56, H - 56, 26);
    ctx.fillStyle = colPanel2;
    ctx.fill();
    ctx.strokeStyle = colGold;
    ctx.globalAlpha = 0.45;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.globalAlpha = 1;

    ctx.textAlign = "center";
    ctx.fillStyle = colGold;
    ctx.font = "900 18px 'Segoe UI', Arial, sans-serif";
    ctx.fillText(`✦  CHRONOS WRAPPED ${new Date().getFullYear()}  ✦`, W / 2, 86);

    ctx.fillStyle = colGreen;
    ctx.font = "900 54px Consolas, monospace";
    ctx.fillText(formatNumber(count) + " s", W / 2, 164);

    ctx.fillStyle = colCyan;
    ctx.font = "800 18px 'Segoe UI', Arial, sans-serif";
    ctx.fillText(`${rank.symbol} ${NC.features.getRankName(rank)} · ★ ${formatNumber(meta.challenges.stars)}`, W / 2, 204);

    const items = [
      { k: tr("stat_visits_k"), v: formatNumber(meta.stats.visits) },
      { k: tr("stat_best_k"), v: `${meta.stats.bestStreak} ${tr("day_pl")}` },
      { k: tr("stat_live_k"), v: formatDurationCompact(BigInt(meta.stats.totalLiveSeconds)) },
      { k: tr("card_stat_ms"), v: `${MILESTONES.filter(m => count >= m.target).length}/${MILESTONES.length}` },
      { k: tr("card_stat_ach"), v: `${Object.keys(meta.achievements).length}/${ACHIEVEMENTS.length}` },
      { k: tr("relics_title"), v: `${Object.keys(meta.relics || {}).length}/12` },
      { k: tr("mod_pomodoro_name").toUpperCase(), v: `${meta.pomodoro.totalCompleted}` },
      { k: tr("mod_journal_name").toUpperCase(), v: `${meta.journal.length}` },
      { k: tr("mod_capsule_name").toUpperCase(), v: `${meta.snapshots.length}` }
    ];

    const cols = 3;
    const gap = 16;
    const cw = (W - 136 - gap * 2) / cols;
    const ch = 104;
    items.forEach((it, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const x = 68 + col * (cw + gap);
      const y = 240 + row * (ch + 14);
      roundRectPath(ctx, x, y, cw, ch, 14);
      ctx.fillStyle = colCard2;
      ctx.fill();
      ctx.strokeStyle = colGreen;
      ctx.globalAlpha = 0.24;
      ctx.stroke();
      ctx.globalAlpha = 1;

      ctx.textAlign = "left";
      ctx.fillStyle = colGold;
      ctx.font = "800 11px 'Segoe UI', Arial, sans-serif";
      ctx.fillText(it.k.slice(0, 26), x + 16, y + 34);
      ctx.fillStyle = colCyan;
      ctx.font = "900 24px Consolas, monospace";
      ctx.fillText(it.v, x + 16, y + 74);
    });

    ctx.textAlign = "center";
    ctx.fillStyle = colMuted;
    ctx.font = "700 12px Consolas, monospace";
    ctx.fillText(`NEON CHRONOS ∞ · ${formatDateTime(Date.now())}`, W / 2, 628);
    ctx.textAlign = "left";
  }

  function downloadWrappedCard(canvas) {
    if (!canvas) return;
    renderWrappedCard(canvas);
    const link = document.createElement("a");
    link.download = `neon-chronos-wrapped-${new Date().getFullYear()}.png`;
    link.href = canvas.toDataURL("image/png");
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  NC.card = {
    renderChronosCard,
    downloadChronosCard,
    renderWrappedCard,
    downloadWrappedCard
  };
})(window.NeonChronos = window.NeonChronos || {});
