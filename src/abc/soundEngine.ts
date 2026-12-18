import type { IllustrationId, LearningItem } from '../data/learningConfig';

/**
 * 結合 Web Audio API 可愛合成音效 + Web Speech API（英文 en-US / 中文 zh-TW，語速 0.85）
 * 支援：
 * - 探索模式（點點樂）
 * - 聽音找找看（自動出題、重聽、答對慶祝、答錯滑稽卡通爆炸音）
 * - 優先播放 learningConfig.ts 中設定的自訂真人 MP3（customAudio）
 */
export class ToddlerSoundEngine {
  private ctx: AudioContext | null = null;
  private muted = false;
  private enVoice: SpeechSynthesisVoice | null = null;
  private zhVoice: SpeechSynthesisVoice | null = null;
  private activeHtmlAudio: HTMLAudioElement | null = null;
  private retainedUtterances = new Set<SpeechSynthesisUtterance>();
  private runToken = 0;

  constructor() {
    this.refreshVoices();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.addEventListener?.('voiceschanged', () => {
        this.refreshVoices();
      });
    }
  }

  private refreshVoices(): void {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const voices = window.speechSynthesis.getVoices();
    if (!voices || voices.length === 0) return;

    const pickBest = (
      pool: SpeechSynthesisVoice[],
      preferredNames: string[]
    ): SpeechSynthesisVoice | null => {
      if (pool.length === 0) return null;
      const localPool = pool.filter((v) => v.localService);
      const searchOrder = localPool.length > 0 ? [localPool, pool] : [pool];
      for (const list of searchOrder) {
        for (const name of preferredNames) {
          const hit = list.find((v) => v.name.toLowerCase().includes(name.toLowerCase()));
          if (hit) return hit;
        }
        if (list.length > 0) return list[0];
      }
      return pool[0];
    };

    const enUs = voices.filter((v) => v.lang.toLowerCase().replace('_', '-').startsWith('en-us'));
    const enAny = voices.filter((v) => v.lang.toLowerCase().startsWith('en'));
    this.enVoice = pickBest(enUs.length > 0 ? enUs : enAny, [
      'Samantha',
      'Karen',
      'Ava',
      'Allison',
      'Moira',
      'Zira',
      'Jenny',
      'Aria',
      'Google US English',
    ]);

    const zhTw = voices.filter((v) => {
      const l = v.lang.toLowerCase().replace('_', '-');
      return l.startsWith('zh-tw') || l.includes('hant');
    });
    const zhAny = voices.filter((v) => v.lang.toLowerCase().startsWith('zh'));
    this.zhVoice = pickBest(zhTw.length > 0 ? zhTw : zhAny, [
      'Meijia',
      'Mei-Jia',
      'Yating',
      'Hanhan',
      'HsiaoChen',
      'Tingting',
      'Ting-Ting',
      'Google 國語',
    ]);
  }

  private ensureAudioContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  /** 在使用者第一次點擊螢幕時預先喚醒 AudioContext，確保爆炸與所有音效即時發聲 */
  public unlockAudio(): void {
    this.ensureAudioContext();
  }

  private withRunningAudio(fn: (ctx: AudioContext) => void): void {
    if (this.muted) return;
    const ctx = this.ensureAudioContext();
    if (!ctx) return;
    if (ctx.state === 'running') {
      fn(ctx);
    } else {
      void ctx.resume().then(() => {
        if (!this.muted) fn(ctx);
      });
    }
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    if (muted) {
      this.stopAll();
    }
  }

  public stopAll(): void {
    this.runToken++;
    if (this.activeHtmlAudio) {
      this.activeHtmlAudio.pause();
      this.activeHtmlAudio.currentTime = 0;
      this.activeHtmlAudio = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
        window.speechSynthesis.cancel();
      }
    }
    this.retainedUtterances.clear();
  }

  // ===== 1. 軟糖按鈕「啵 + Boing!」Q 彈音效 =====
  public playButtonBoing(index = 0): void {
    if (this.muted) return;
    const ctx = this.ensureAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const scale = [293.66, 329.63, 369.99, 392.0, 440.0, 493.88, 523.25, 587.33];
    const base = scale[Math.abs(index) % scale.length];

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(base * 0.72, now);
    osc.frequency.exponentialRampToValueAtTime(base * 1.65, now + 0.11);
    osc.frequency.exponentialRampToValueAtTime(base * 1.24, now + 0.22);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.22, now + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.28);
  }

  // ===== 2. 答對輕快慶祝鐘琴 + 星星音 =====
  public playCorrectFanfare(): void {
    if (this.muted) return;
    const ctx = this.ensureAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const melody = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    melody.forEach((f, idx) => {
      this.bellNote(ctx, f, now + idx * 0.07, 0.34, 0.16);
    });
  }

  // ===== 2.5 翻頁輕快小氣泡音效 =====
  public playPageFlip(): void {
    this.withRunningAudio((ctx) => {
      const now = ctx.currentTime;
      this.toneSweep(ctx, 'sine', 360, 620, now, 0.12, 0.14);
      this.bellNote(ctx, 783.99, now + 0.06, 0.14, 0.09);
    });
  }

  // ===== 3. 找找趣答錯：清晰震撼又帶卡通趣味的「轟砰！」爆炸音效 =====
  public playCartoonBoom(): void {
    this.withRunningAudio((ctx) => {
      const now = ctx.currentTime;

      // 建立主增益避免爆音削波
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.95, now);
      master.connect(ctx.destination);

      // 階段一 (0 ~ 0.19s)：卡片劇烈抖動的「喀啦喀啦」蓄力引信音
      this.toneSweepTo(ctx, master, 'triangle', 300, 480, now, 0.075, 0.16);
      this.toneSweepTo(ctx, master, 'triangle', 460, 320, now + 0.08, 0.075, 0.16);
      this.toneSweepTo(ctx, master, 'sawtooth', 360, 620, now + 0.15, 0.06, 0.13);

      // 階段二 (0.20s)：核心大爆炸「KABOOM！砰轟——」
      const boomTime = now + 0.2;

      // (A) 瞬間高衝擊爆裂亮音（Crack / Flash）
      this.toneSweepTo(ctx, master, 'sawtooth', 520, 65, boomTime, 0.16, 0.42);

      // (B) 超渾厚低音震波（Sub-bass Impact Drop）
      const sub = ctx.createOscillator();
      const subGain = ctx.createGain();
      sub.type = 'sine';
      sub.frequency.setValueAtTime(210, boomTime);
      sub.frequency.exponentialRampToValueAtTime(52, boomTime + 0.18);
      sub.frequency.exponentialRampToValueAtTime(30, boomTime + 0.56);
      subGain.gain.setValueAtTime(0.001, boomTime);
      subGain.gain.linearRampToValueAtTime(0.68, boomTime + 0.014);
      subGain.gain.exponentialRampToValueAtTime(0.001, boomTime + 0.58);
      sub.connect(subGain);
      subGain.connect(master);
      sub.start(boomTime);
      sub.stop(boomTime + 0.6);

      // (C) 寬頻爆炸轟鳴雜訊（Explosion Roar & Smoke）
      const roarDur = 0.65;
      const bufLen = Math.floor(ctx.sampleRate * roarDur);
      const buf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < bufLen; i++) {
        const progress = i / bufLen;
        const env = Math.pow(1 - progress, 1.35);
        data[i] = (Math.random() * 2 - 1) * env;
      }

      // 低頻轟隆層
      const noiseLow = ctx.createBufferSource();
      noiseLow.buffer = buf;
      const lpFilter = ctx.createBiquadFilter();
      lpFilter.type = 'lowpass';
      lpFilter.frequency.setValueAtTime(2400, boomTime);
      lpFilter.frequency.exponentialRampToValueAtTime(140, boomTime + roarDur);
      lpFilter.Q.value = 1.6;

      const nLowGain = ctx.createGain();
      nLowGain.gain.setValueAtTime(0.001, boomTime);
      nLowGain.gain.linearRampToValueAtTime(0.62, boomTime + 0.012);
      nLowGain.gain.exponentialRampToValueAtTime(0.001, boomTime + roarDur);

      noiseLow.connect(lpFilter);
      lpFilter.connect(nLowGain);
      nLowGain.connect(master);
      noiseLow.start(boomTime);
      noiseLow.stop(boomTime + roarDur + 0.03);

      // 中高頻爆裂火花劈啪聲（Crackle layer）
      const crackleDur = 0.34;
      const cLen = Math.floor(ctx.sampleRate * crackleDur);
      const cBuf = ctx.createBuffer(1, cLen, ctx.sampleRate);
      const cData = cBuf.getChannelData(0);
      for (let i = 0; i < cLen; i++) {
        const gate = Math.random() > 0.72 ? 1 : 0.2;
        cData[i] = (Math.random() * 2 - 1) * gate * (1 - i / cLen);
      }
      const noiseCrack = ctx.createBufferSource();
      noiseCrack.buffer = cBuf;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(1350, boomTime);
      bp.Q.value = 0.9;
      const cGain = ctx.createGain();
      cGain.gain.setValueAtTime(0.45, boomTime + 0.01);
      cGain.gain.exponentialRampToValueAtTime(0.001, boomTime + crackleDur);
      noiseCrack.connect(bp);
      bp.connect(cGain);
      cGain.connect(master);
      noiseCrack.start(boomTime + 0.01);
      noiseCrack.stop(boomTime + crackleDur + 0.02);

      // 階段三 (0.58s)：尾端補一聲滑稽可愛小彈簧「boing～」，讓幼兒笑出來無挫折
      this.toneSweepTo(ctx, master, 'sine', 240, 560, boomTime + 0.36, 0.18, 0.16);
    });
  }

  // ===== 4. 單字插畫「噗通！」彈出慶祝鈴鐺 + 趣味音效 =====
  public playWordPopAndFoley(illustrationId: IllustrationId): void {
    this.withRunningAudio((ctx) => {
      const now = ctx.currentTime;

      const sparkleNotes = [523.25, 659.25, 783.99, 1046.5];
      sparkleNotes.forEach((freq, idx) => {
        this.bellNote(ctx, freq, now + idx * 0.05, 0.22, 0.09);
      });

      if (illustrationId === 'door') {
        this.toneSweep(ctx, 'triangle', 320, 520, now + 0.22, 0.3, 0.09);
        this.toneSweep(ctx, 'sine', 170, 72, now + 1.12, 0.15, 0.16);
        this.toneSweep(ctx, 'sine', 880, 1174, now + 1.58, 0.2, 0.1);
      } else if (illustrationId === 'elevator') {
        this.bellNote(ctx, 987.77, now + 0.2, 0.4, 0.13);
        this.bellNote(ctx, 783.99, now + 0.44, 0.48, 0.13);
      } else if (illustrationId === 'fan') {
        this.playSoftNoise(ctx, now + 0.18, 0.62, 620, 0.09);
      } else if (illustrationId === 'xylophone') {
        [523.25, 587.33, 659.25, 783.99, 880, 1046.5].forEach((f, i) => {
          this.bellNote(ctx, f, now + 0.18 + i * 0.065, 0.24, 0.11);
        });
      } else if (illustrationId === 'violin') {
        [440, 554.37, 659.25, 880].forEach((f, i) => {
          this.toneSweep(ctx, 'triangle', f, f * 1.01, now + 0.18 + i * 0.11, 0.22, 0.1);
        });
      } else if (illustrationId === 'train') {
        // 可愛火車嗚～嗚～汽笛聲
        this.toneSweep(ctx, 'triangle', 523.25, 523.25, now + 0.2, 0.2, 0.12);
        this.toneSweep(ctx, 'triangle', 659.25, 622.25, now + 0.46, 0.3, 0.12);
      } else if (illustrationId === 'whale') {
        this.toneSweep(ctx, 'sine', 300, 780, now + 0.2, 0.28, 0.11);
        this.playSoftNoise(ctx, now + 0.32, 0.35, 950, 0.09);
      } else if (illustrationId === 'zip') {
        // 拉鍊「茲～」滑動音效
        this.toneSweep(ctx, 'sawtooth', 340, 1180, now + 0.2, 0.22, 0.08);
        this.playSoftNoise(ctx, now + 0.2, 0.26, 1800, 0.08);
      } else if (illustrationId === 'ice' || illustrationId === 'star' || illustrationId === 'key') {
        [1174.66, 1479.98, 1760].forEach((f, i) => {
          this.bellNote(ctx, f, now + 0.2 + i * 0.08, 0.24, 0.09);
        });
      } else if (illustrationId === 'car' || illustrationId === 'plane') {
        this.toneSweep(ctx, 'triangle', 311, 392, now + 0.2, 0.15, 0.09);
        this.toneSweep(ctx, 'triangle', 311, 392, now + 0.4, 0.18, 0.09);
      } else {
        this.toneSweep(ctx, 'sine', 280, 520, now + 0.2, 0.18, 0.1);
      }
    });
  }

  public playSoftRetract(): void {
    if (this.muted) return;
    const ctx = this.ensureAudioContext();
    if (!ctx) return;
    this.toneSweep(ctx, 'sine', 520, 280, ctx.currentTime, 0.18, 0.08);
  }

  // ===== 5. 點點樂（探索模式）節奏發音 =====
  public async playExploreItem(item: LearningItem, onWordReveal: () => void): Promise<void> {
    const token = ++this.runToken;
    let revealed = false;
    const triggerRevealOnce = () => {
      if (revealed || token !== this.runToken) return;
      revealed = true;
      onWordReveal();
    };

    if (this.muted) {
      await this.wait(1050);
      triggerRevealOnce();
      return;
    }

    // 優先使用自訂 MP3
    if (item.customAudio?.exploreFull) {
      const fb = globalThis.setTimeout(triggerRevealOnce, 1250);
      await this.playHtmlAudioFile(item.customAudio.exploreFull, token);
      globalThis.clearTimeout(fb);
      triggerRevealOnce();
      return;
    }

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      if (!this.enVoice || !this.zhVoice) this.refreshVoices();

      if (item.exploreSpeech.kind === 'abc') {
        const { letterName, phonicsSound, word, zhFollowUp } = item.exploreSpeech;
        // 同步啟動第一段：A! A! a!
        await this.speakSegment(
          `${letterName}! ${letterName}! ${phonicsSound ?? letterName}!`,
          'en-US',
          0.85,
          1.2,
          token,
          2200
        );
        if (token !== this.runToken) return;

        // 停頓 0.5 秒
        await this.wait(500);
        if (token !== this.runToken) return;

        // 彈出大插畫並唸英文單字
        triggerRevealOnce();
        await this.speakSegment(`${word}!`, 'en-US', 0.85, 1.2, token, 1800);
        if (token !== this.runToken) return;

        // 接著唸中文
        if (zhFollowUp) {
          await this.wait(150);
          if (token !== this.runToken) return;
          await this.speakSegment(zhFollowUp, 'zh-TW', 0.85, 1.15, token, 1600);
        }
      } else {
        // ㄅㄆㄇ & 學中文：重複唸字/注音兩次 → 停頓 0.5 秒 → 彈出大插畫並唸詞彙
        const { letterName, word } = item.exploreSpeech;
        await this.speakSegment(`${letterName}！ ${letterName}！`, 'zh-TW', 0.85, 1.18, token, 1800);
        if (token !== this.runToken) return;

        await this.wait(500);
        if (token !== this.runToken) return;

        triggerRevealOnce();
        await this.speakSegment(`${word}！`, 'zh-TW', 0.85, 1.16, token, 1700);
      }
    } else {
      await this.wait(1050);
      triggerRevealOnce();
    }
  }

  // ===== 6. 聽音找找看（遊戲模式）唸題目 =====
  public async playQuizQuestion(item: LearningItem): Promise<void> {
    const token = ++this.runToken;
    if (this.muted) return;

    if (item.customAudio?.quizQuestion) {
      await this.playHtmlAudioFile(item.customAudio.quizQuestion, token);
      return;
    }

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      if (!this.enVoice || !this.zhVoice) this.refreshVoices();
      const { prefixZh, targetText, targetLang, hintText, hintLang } = item.quizPrompt;

      if (targetLang === 'en-US') {
        // 中英分段自然朗讀：「請問哪一個是」→「A？」→「Apple！」
        await this.speakSegment(prefixZh, 'zh-TW', 0.86, 1.15, token, 1600);
        if (token !== this.runToken) return;
        await this.speakSegment(`${targetText}?`, 'en-US', 0.84, 1.2, token, 1200);
        if (token !== this.runToken) return;
        if (hintText && hintLang) {
          await this.wait(220);
          if (token !== this.runToken) return;
          await this.speakSegment(`${hintText}!`, hintLang, 0.85, 1.18, token, 1400);
        }
      } else {
        // 全中文流暢朗讀：「請問哪一個是 ㄅ？ 爸爸！」或「請問哪一個是 太陽？」
        const sentence = hintText ? `${prefixZh} ${targetText}？ ${hintText}！` : `${prefixZh} ${targetText}？`;
        await this.speakSegment(sentence, 'zh-TW', 0.85, 1.16, token, 2600);
      }
    }
  }

  // ===== 7. 答對語音稱讚 =====
  public async playPraise(item: LearningItem): Promise<void> {
    const token = ++this.runToken;
    if (this.muted) return;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      if (!this.zhVoice) this.refreshVoices();
      const praises = ['答對了！好棒！', '太厲害了！', '耶！找對囉！', '你好聰明！'];
      const msg = praises[Math.floor(Math.random() * praises.length)];
      await this.speakSegment(msg, 'zh-TW', 0.9, 1.2, token, 1400);
      if (token !== this.runToken) return;
      if (item.topic === 'abc') {
        await this.speakSegment(`${item.word}!`, 'en-US', 0.85, 1.2, token, 1200);
      }
    }
  }

  private speakSegment(
    text: string,
    lang: 'en-US' | 'zh-TW',
    rate: number,
    pitch: number,
    token: number,
    maxWaitMs: number,
    allowVoiceOverride = true
  ): Promise<void> {
    return new Promise((resolve) => {
      if (token !== this.runToken || this.muted || !('speechSynthesis' in window)) {
        resolve();
        return;
      }

      const synth = window.speechSynthesis;
      let settled = false;

      const finish = () => {
        if (settled) return;
        settled = true;
        globalThis.clearTimeout(guard);
        this.retainedUtterances.delete(utter);
        resolve();
      };

      const guard = globalThis.setTimeout(finish, maxWaitMs);

      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = lang;
      utter.rate = rate;
      utter.pitch = pitch;
      utter.volume = 1;

      const chosenVoice = lang === 'zh-TW' ? this.zhVoice : this.enVoice;
      if (allowVoiceOverride && chosenVoice) {
        utter.voice = chosenVoice;
      }

      this.retainedUtterances.add(utter);

      utter.onend = finish;
      utter.onerror = () => {
        if (allowVoiceOverride && chosenVoice && !settled && token === this.runToken) {
          settled = true;
          globalThis.clearTimeout(guard);
          this.retainedUtterances.delete(utter);
          void this.speakSegment(text, lang, rate, pitch, token, maxWaitMs, false).then(resolve);
          return;
        }
        finish();
      };

      try {
        if (synth.paused) synth.resume();
        synth.speak(utter);
        globalThis.setTimeout(() => {
          if (!settled && synth.paused) synth.resume();
        }, 80);
      } catch {
        finish();
      }
    });
  }

  private playHtmlAudioFile(src: string, token: number): Promise<void> {
    return new Promise((resolve) => {
      if (token !== this.runToken || this.muted) {
        resolve();
        return;
      }
      try {
        const audio = new Audio(src);
        this.activeHtmlAudio = audio;
        const done = () => {
          if (this.activeHtmlAudio === audio) this.activeHtmlAudio = null;
          resolve();
        };
        audio.onended = done;
        audio.onerror = done;
        void audio.play().catch(done);
      } catch {
        resolve();
      }
    });
  }

  private toneSweep(
    ctx: AudioContext,
    type: OscillatorType,
    fStart: number,
    fEnd: number,
    startTime: number,
    dur: number,
    peakGain: number
  ): void {
    this.toneSweepTo(ctx, ctx.destination, type, fStart, fEnd, startTime, dur, peakGain);
  }

  private toneSweepTo(
    ctx: AudioContext,
    destination: AudioNode,
    type: OscillatorType,
    fStart: number,
    fEnd: number,
    startTime: number,
    dur: number,
    peakGain: number
  ): void {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(fStart, startTime);
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, fEnd), startTime + dur * 0.82);
    g.gain.setValueAtTime(0.001, startTime);
    g.gain.linearRampToValueAtTime(peakGain, startTime + 0.015);
    g.gain.exponentialRampToValueAtTime(0.001, startTime + dur);
    osc.connect(g);
    g.connect(destination);
    osc.start(startTime);
    osc.stop(startTime + dur + 0.02);
  }

  private bellNote(
    ctx: AudioContext,
    freq: number,
    startTime: number,
    dur: number,
    peakGain: number
  ): void {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);
    g.gain.setValueAtTime(0.001, startTime);
    g.gain.linearRampToValueAtTime(peakGain, startTime + 0.01);
    g.gain.exponentialRampToValueAtTime(0.001, startTime + dur);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + dur + 0.02);
  }

  private playSoftNoise(
    ctx: AudioContext,
    startTime: number,
    dur: number,
    centerFreq: number,
    peakGain: number
  ): void {
    const bufLen = Math.floor(ctx.sampleRate * dur);
    const buf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufLen; i++) data[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = centerFreq;
    filter.Q.value = 2;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.001, startTime);
    g.gain.linearRampToValueAtTime(peakGain, startTime + 0.12);
    g.gain.exponentialRampToValueAtTime(0.001, startTime + dur);
    src.connect(filter);
    filter.connect(g);
    g.connect(ctx.destination);
    src.start(startTime);
    src.stop(startTime + dur + 0.02);
  }

  private wait(ms: number): Promise<void> {
    return new Promise((resolve) => {
      globalThis.setTimeout(resolve, ms);
    });
  }
}
