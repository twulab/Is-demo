// iˢ Home 離線快取（由 tools/build_site.py 產生，請勿手改）
const VER = 'ishome-08b8eaf0e4';
const SHELL = ["./", "index.html", "runtime.json", "manifest.webmanifest", "icon-512.png", "icon-192.png", "apple-touch-icon.png"];
const IMGS = ["img/bar_mid_chin_n02.webp", "img/bar_wide_cheers_c05.webp", "img/bar_wide_cocktail_n01.webp", "img/bar_wide_lookback_n02.webp", "img/bar_wide_sip_n02.webp", "img/bar_wide_toast_n02.webp", "img/bg_bar.webp", "img/bg_closet.webp", "img/bg_computer.webp", "img/bg_entrance.webp", "img/bg_entrance_tank.webp", "img/bg_game.webp", "img/bg_garage.webp", "img/bg_garden.webp", "img/bg_guest.webp", "img/bg_gym.webp", "img/bg_gym_glass.webp", "img/bg_his_closet.webp", "img/bg_kitchen.webp", "img/bg_laundry.webp", "img/bg_living.webp", "img/bg_living_tv.webp", "img/bg_master.webp", "img/bg_master_bath.webp", "img/bg_master_bath_gs.webp", "img/bg_master_bath_pool.webp", "img/bg_master_bath_under.webp", "img/bg_master_win.webp", "img/bg_pool.webp", "img/bg_pool_water2.webp", "img/bg_study.webp", "img/bg_washitsu.webp", "img/bg_washitsu_view.webp", "img/bg_workshop.webp", "img/bg_workshop2.webp", "img/bg_workshop_gs2.webp", "img/closet_wide_armhold_w03.webp", "img/closet_wide_bag_w01.webp", "img/closet_wide_earring_w02.webp", "img/closet_wide_present_w04.webp", "img/closet_wide_ready_n02.webp", "img/closet_wide_twirl_g01.webp", "img/closet_wide_zip_n02.webp", "img/computer_wide_badge_c02.webp", "img/computer_wide_headset_tactical.webp", "img/computer_wide_hugpad_w01.webp", "img/entrance_wide_carryjacket_w03.webp", "img/entrance_wide_hangbag_c05.webp", "img/entrance_wide_heel_c02.webp", "img/entrance_wide_lanyard_c02.webp", "img/entrance_wide_tablet_c02.webp", "img/entrance_wide_wave_c02.webp", "img/game_mid_music_m01.webp", "img/game_mid_smile_m01.webp", "img/garage_wide_handbag_w01.webp", "img/garage_wide_jacket_w01.webp", "img/garage_wide_keys_w01.webp", "img/garage_wide_stride_c02.webp", "img/garage_wide_trip_s23.webp", "img/garage_wide_walk_s23.webp", "img/garden_wide_hat_s19.webp", "img/garden_wide_sakura_c26.webp", "img/garden_wide_show_s23.webp", "img/garden_wide_water_s19.webp", "img/guest_wide_chin_s23.webp", "img/guest_wide_towels_h01.webp", "img/guest_wide_wave_s19.webp", "img/guest_wide_wave_s23.webp", "img/gym_wide_hip_l89.webp", "img/gym_wide_jog_l82.webp", "img/gym_wide_lace_l82.webp", "img/gym_wide_lean_l89.webp", "img/gym_wide_lunge_l89.webp", "img/gym_wide_neck_l82.webp", "img/gym_wide_overhead_l82.webp", "img/gym_wide_reach_l89.webp", "img/gym_wide_sweat_l89.webp", "img/gym_wide_toe_l82.webp", "img/his_closet_wide_clasp_l58.webp", "img/his_closet_wide_collar_c08.webp", "img/his_closet_wide_hip_l58.webp", "img/his_closet_wide_lookback_c08.webp", "img/his_closet_wide_ready_l58.webp", "img/his_closet_wide_tie_n02.webp", "img/his_closet_wide_wait_c08.webp", "img/is_wide_robeclasp_robe2.webp", "img/is_wide_robeipad_robe2.webp", "img/is_wide_robepresent_robe2.webp", "img/is_wide_skirtclasp_c02s.webp", "img/is_wide_skirtpresent_c02s.webp", "img/kitchen_mid_spoon_h01.webp", "img/kitchen_wide_coffee_c05.webp", "img/kitchen_wide_cook_h01.webp", "img/kitchen_wide_taste_c05.webp", "img/laundry_wide_armscross_s19.webp", "img/laundry_wide_basket_h01.webp", "img/laundry_wide_hip_s23.webp", "img/living_close_chin_c05.webp", "img/living_mid_laugh_c05.webp", "img/living_mid_mug_h01.webp", "img/living_mid_think_c05.webp", "img/living_wide_armscross_c05.webp", "img/living_wide_pockets_c05.webp", "img/living_wide_relax_h01.webp", "img/mask_bar.png", "img/mask_computer.png", "img/mask_garden.png", "img/mask_guest.png", "img/mask_gym.png", "img/mask_his_closet.png", "img/mask_kitchen.png", "img/mask_laundry.png", "img/mask_living.png", "img/mask_master.png", "img/mask_master_bath.png", "img/mask_study.png", "img/mask_washitsu.png", "img/mask_workshop2.png", "img/master_bath_wide_chinrest_l01.webp", "img/master_bath_wide_hairtwirl_l01.webp", "img/master_bath_wide_stand_l01.webp", "img/master_mid_pillow_l01.webp", "img/master_wide_clasp_l01.webp", "img/master_wide_crosslegs_l01.webp", "img/master_wide_goodnight_l01.webp", "img/master_wide_lookback_l01.webp", "img/master_wide_wave_c05.webp", "img/og-cover.jpg", "img/pool_wide_backbend_y01.webp", "img/pool_wide_legup_y01.webp", "img/pool_wide_sidebend_c20.webp", "img/pool_wide_towel_b28.webp", "img/pool_wide_tree_c20.webp", "img/pool_wide_warrior_c20.webp", "img/pool_wide_watch_c19.webp", "img/pool_wide_yoga_c20.webp", "img/study_mid_folder_w01.webp", "img/study_wide_jacket_w01.webp", "img/study_wide_readpad_w01.webp", "img/study_wide_sidepad_w01.webp", "img/study_wide_tablet_w01.webp", "img/suit_wide_armjacket_c02.webp", "img/suit_wide_clasp_c02.webp", "img/suit_wide_hiphand_c02.webp", "img/suit_wide_ipadpresent_c02.webp", "img/suit_wide_pointright_c02.webp", "img/suit_wide_presentleft_c02.webp", "img/suit_wide_shoulderjacket_c02.webp", "img/ui_switch.webp", "img/vmask_game.png", "img/vmask_master_bath.png", "img/vmask_study.png", "img/vmask_study_win2.png", "img/vmask_washitsu2.png", "img/vmask_workshop2.png", "img/washitsu_wide_fan_c26.webp", "img/washitsu_wide_flower_c17.webp", "img/washitsu_wide_seiza_c26.webp", "img/washitsu_wide_tea_c17.webp", "img/washitsu_wide_tea_h01.webp", "img/workshop_wide_drill_c05.webp"];
self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(VER);
    await c.addAll(SHELL);
    // 圖片在背景慢慢存，不擋住安裝；失敗的下次再補
    Promise.all(IMGS.map(u => c.match(u).then(m => m || c.add(u).catch(() => {}))));
    self.skipWaiting();
  })());
});
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== VER) await caches.delete(k);
    await self.clients.claim();
    const c = await caches.open(VER);
    for (const u of IMGS) { if (!(await c.match(u))) { try { await c.add(u); } catch (_) {} } }
  })());
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Google 字型：先用快取，背景更新
  if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(caches.open(VER + '-font').then(async c => {
      const hit = await c.match(req);
      const net = fetch(req).then(r => { if (r.ok || r.type === 'opaque') c.put(req, r.clone()); return r; }).catch(() => hit);
      return hit || net;
    }));
    return;
  }
  if (url.origin !== location.origin) return;
  const path = url.pathname;
  // 影片檔不經過快取（iPhone 播影片要分段讀取，快取整檔會播不出來）
  if (/\.mp4$/i.test(path)) return;
  // 圖片：快取優先
  if (/\/img\//.test(path)) {
    e.respondWith(caches.open(VER).then(async c => {
      const hit = await c.match(req, {ignoreSearch: true});
      if (hit) return hit;
      const r = await fetch(req); if (r.ok) c.put(req, r.clone()); return r;
    }));
    return;
  }
  // 頁面與資料：網路優先，離線時用快取
  e.respondWith((async () => {
    const c = await caches.open(VER);
    try {
      const r = await fetch(req, {cache: 'no-store'});
      if (r.ok) c.put(req.mode === 'navigate' ? 'index.html' : req, r.clone());
      return r;
    } catch (_) {
      return (await c.match(req, {ignoreSearch: true})) ||
             (req.mode === 'navigate' ? await c.match('index.html') : undefined) ||
             new Response('離線中，且尚未存到這個檔案。', {status: 503, headers: {'Content-Type': 'text/plain; charset=utf-8'}});
    }
  })());
});
