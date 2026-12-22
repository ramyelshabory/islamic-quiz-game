/* ======================================================
   تحدي الإيمان - طبقة الاتصال بالتحدي الأونلاين (Online Duel)
   مسؤول فقط عن الاتصال بـ Supabase (RPC + Realtime).
   منطق عرض اللعبة نفسه بالكامل موجود في app.js.
   ====================================================== */
(function () {
  "use strict";

  const SUPABASE_URL = "https://phnmlxlxlljeokduqdtq.supabase.co";
  const SUPABASE_ANON_KEY =
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBobm1seGx4bGxqZW9rZHVxZHRxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc4OTAyMTcsImV4cCI6MjExMzQ2NjIxN30.g1Be6tMoSysyUJ5WGjaZQTb1OQqUemwo_SgVvuniNQs";

  let client = null;
  function getClient() {
    if (!client && window.supabase && window.supabase.createClient) {
      client = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    }
    return client;
  }

  window.Duel = {
    isAvailable() {
      return !!getClient();
    },

    // يدوّر على خصم منتظر في نفس التصنيف/المستوى، أو يفتح غرفة انتظار جديدة
    async findOrCreateDuel(playerId, nickname, cat, lvl, questionIds) {
      const sb = getClient();
      const { data, error } = await sb.rpc("find_or_create_duel", {
        p_player_id: playerId,
        p_nickname: nickname,
        p_cat: cat,
        p_lvl: lvl,
        p_question_ids: questionIds,
      });
      if (error) throw error;
      return data;
    },

    async cancelDuel(duelId, playerId) {
      const sb = getClient();
      try {
        await sb.rpc("cancel_duel", { p_duel_id: duelId, p_player_id: playerId });
      } catch (e) {
        /* best effort */
      }
    },

    async submitAnswer(duelId, playerId, qIndex, correct) {
      const sb = getClient();
      const { error } = await sb
        .from("duel_answers")
        .insert({ duel_id: duelId, player_id: playerId, q_index: qIndex, correct });
      // 23505 = duplicate key (نفس السؤال اتبعت مرتين) - نتجاهله
      if (error && error.code !== "23505") throw error;
    },

    async finishDuel(duelId, playerId) {
      const sb = getClient();
      const { data, error } = await sb.rpc("finish_duel", {
        p_duel_id: duelId,
        p_player_id: playerId,
      });
      if (error) throw error;
      return data;
    },

    async fetchDuel(duelId) {
      const sb = getClient();
      const { data, error } = await sb.from("duels").select("*").eq("id", duelId).single();
      if (error) throw error;
      return data;
    },

    async getResult(duelId) {
      const sb = getClient();
      const { data, error } = await sb.rpc("get_duel_result", { p_duel_id: duelId });
      if (error) throw error;
      return (data && data[0]) || null;
    },

    // يرجّع دالة لإلغاء الاشتراك
    subscribeDuelRow(duelId, onUpdate) {
      const sb = getClient();
      const channel = sb
        .channel("duel-row-" + duelId)
        .on(
          "postgres_changes",
          { event: "UPDATE", schema: "public", table: "duels", filter: "id=eq." + duelId },
          (payload) => onUpdate(payload.new)
        )
        .subscribe();
      return () => sb.removeChannel(channel);
    },

    subscribeAnswers(duelId, onInsert) {
      const sb = getClient();
      const channel = sb
        .channel("duel-answers-" + duelId)
        .on(
          "postgres_changes",
          { event: "INSERT", schema: "public", table: "duel_answers", filter: "duel_id=eq." + duelId },
          (payload) => onInsert(payload.new)
        )
        .subscribe();
      return () => sb.removeChannel(channel);
    },
  };
})();
