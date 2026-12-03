/* ================================================================
   PostHog analytics for missiongrid.cloud
   SETUP: paste your PostHog Project API key (starts with "phc_")
   into MG_POSTHOG_KEY below. PostHog → Settings → Project → Project API key.
   If your project is on PostHog's EU cloud, change MG_POSTHOG_HOST to
   "https://eu.i.posthog.com". Until a key is set, nothing loads.
   ================================================================ */
(function () {
  var MG_POSTHOG_KEY = "";
  var MG_POSTHOG_HOST = "https://us.i.posthog.com";

  if (!MG_POSTHOG_KEY) return;

  !function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="init capture register register_once register_for_session unregister unregister_for_session getFeatureFlag getFeatureFlagPayload isFeatureEnabled reloadFeatureFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSessionId getSurveys getActiveMatchingSurveys renderSurvey canRenderSurvey getNextSurveyStep identify setPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags reset get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException loadToolbar get_property getSessionProperty createPersonProfile opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing clear_opt_in_out_capturing debug".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);

  window.posthog.init(MG_POSTHOG_KEY, {
    api_host: MG_POSTHOG_HOST,
    person_profiles: "identified_only",   // only sign-ups become person profiles
    capture_pageview: true,
    capture_pageleave: true,
    session_recording: { maskAllInputs: true } // never record what people type
  });
})();

/* Safe helpers: do nothing when PostHog isn't loaded. */
window.mgTrack = function (event, props) {
  try { if (window.posthog && window.posthog.capture) window.posthog.capture(event, props || {}); } catch (_) {}
};
window.mgIdentify = function (id, props) {
  try { if (window.posthog && window.posthog.identify) window.posthog.identify(id, props || {}); } catch (_) {}
};
