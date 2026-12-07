// Native Android Capacitor Bridge (15-min Advance Notifications + Clock Alarm Intents)
(function() {
  const isNative = () => !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());

  async function scheduleDailyNotifications() {
    if (!isNative()) return;
    const LocalNotifications = window.Capacitor?.Plugins?.LocalNotifications;
    if (!LocalNotifications) return;

    try {
      const perm = await LocalNotifications.requestPermissions();
      if (perm.display !== 'granted') return;

      const pending = await LocalNotifications.getPending();
      if (pending.notifications && pending.notifications.length) {
        await LocalNotifications.cancel({ notifications: pending.notifications.map(n => ({ id: n.id })) });
      }

      // Read shift offset & WFH from saved state
      let off = 0, isWfh = false, lateOff = 0;
      try {
        const raw = localStorage.getItem('aegis2028_state_v4');
        if (raw) {
          const st = JSON.parse(raw);
          off = Number(st.shiftOffsetMin) || 0;
          isWfh = !!st.workFromHome;
          lateOff = Number(st.lateEndOffsetMin) || 0;
        }
      } catch (e) {}

      const now = new Date();
      const items = [
        { id: 101, min: 450 + lateOff, title: 'Wake Up & 10-Min Calm in 15m', body: '500 ml water + Daily Calm before checking social media.' },
        { id: 102, min: 530 + (lateOff > 0 ? 25 : 0), title: 'Batch Cooking in 15m', body: 'Cook breakfast + office tiffins (max 1 tsp oil/dish).' },
        { id: 103, min: isWfh ? 630 : 1050 + off, title: 'Workout Session in 15m', body: isWfh ? '40-Min Home Workout starting soon.' : '40-Min Wells Fargo Gym break starting soon.' },
        { id: 104, min: 1230 + off, title: 'Light Dinner in 15m', body: 'Finish dinner before 9 PM to protect blood pressure & sleep.' },
        { id: 105, min: 1415 + (isWfh ? off - 40 : off), title: 'Nightly Journal & Calm Sleep Story in 15m', body: 'Log your Mindset journal & start your Sleep Story.' }
      ];

      const toSchedule = [];
      items.forEach(it => {
        const fireMin = it.min - 15; // 15 minutes before each task
        const fireDate = new Date(now.getFullYear(), now.getMonth(), now.getDate(), Math.floor(fireMin / 60), fireMin % 60, 0);
        if (fireDate <= now) fireDate.setDate(fireDate.getDate() + 1);
        toSchedule.push({
          id: it.id,
          title: it.title,
          body: it.body,
          schedule: { at: fireDate, repeats: true, every: 'day' }
        });
      });

      if (toSchedule.length) await LocalNotifications.schedule({ notifications: toSchedule });
    } catch (e) {
      console.warn('Notification scheduling skipped:', e);
    }
  }

  window.addEventListener('load', () => {
    setTimeout(scheduleDailyNotifications, 1500);
  });
  window.aegisRescheduleNotifications = scheduleDailyNotifications;
})();
