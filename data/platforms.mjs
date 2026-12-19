/**
 * TraceClean platform catalog.
 * Each entry describes a public service and how to check/delete an account.
 *
 * check.type:
 *  - "gravatar"        : MD5 email -> gravatar profile (real, CORS-friendly)
 *  - "github_email"    : GitHub public email search (real API, rate-limited)
 *  - "http"            : generic HTTP probe via relay/browser (best-effort)
 *  - "manual"          : no automated check; user confirms manually
 *
 * NOTE: "found" is only reported on a definite positive signal.
 * Ambiguous/CORS-blocked results return "inconclusive".
 */
export const PLATFORMS = [
  // --- Easy (direct self-serve) ---
  { id:"spotify", name:"Spotify", category:"Entertainment", difficulty:"easy", deleteUrl:"https://support.spotify.com/us/article/close-account/", gdprEmail:null, note:"Direct self-serve account closure available in privacy settings; 7-day reactivation window.", check:{type:"manual"} },
  { id:"github", name:"GitHub", category:"Developer", difficulty:"easy", deleteUrl:"https://github.com/settings/admin", gdprEmail:null, note:"Delete from Settings → Account. Repos and gists are removed after the grace period.", check:{type:"github_email"} },
  { id:"reddit", name:"Reddit", category:"Social / Forums", difficulty:"easy", deleteUrl:"https://www.reddit.com/settings/account", gdprEmail:"redditdatarequests@reddit.com", note:"Self-serve deactivation in account settings. Posts/comments must be removed separately.", check:{type:"manual"} },
  { id:"pinterest", name:"Pinterest", category:"Social", difficulty:"easy", deleteUrl:"https://www.pinterest.com/settings/account-settings", gdprEmail:"privacy-support@pinterest.com", note:"Self-serve account deletion from settings; 14-day grace period.", check:{type:"manual"} },
  { id:"discord", name:"Discord", category:"Community", difficulty:"easy", deleteUrl:"https://support.discord.com/hc/en-us/articles/212500837-How-do-I-permanently-delete-my-account-", gdprEmail:"privacy@discord.com", note:"Self-serve deletion in User Settings. Disable 2FA/ownership transfers first.", check:{type:"manual"} },
  { id:"dropbox", name:"Dropbox", category:"Cloud Storage", difficulty:"easy", deleteUrl:"https://www.dropbox.com/account/general", gdprEmail:"privacy@dropbox.com", note:"Delete from account general settings. Files removed after retention window.", check:{type:"manual"} },
  { id:"notion", name:"Notion", category:"Productivity", difficulty:"easy", deleteUrl:"https://www.notion.so/my-account", gdprEmail:"team@makenotion.com", note:"Delete workspace/account from Settings & Members.", check:{type:"manual"} },
  { id:"figma", name:"Figma", category:"Design", difficulty:"easy", deleteUrl:"https://www.figma.com/settings", gdprEmail:"privacy@figma.com", note:"Account deletion available in account settings.", check:{type:"manual"} },
  { id:"trello", name:"Trello", category:"Productivity", difficulty:"easy", deleteUrl:"https://trello.com/your/account", gdprEmail:"privacy@atlassian.com", note:"Delete account from Atlassian/Trello account settings.", check:{type:"manual"} },
  { id:"slack", name:"Slack", category:"Communication", difficulty:"easy", deleteUrl:"https://slack.com/account/settings", gdprEmail:"privacy@slack.com", note:"Deactivate account per workspace; workspace owners manage full deletion.", check:{type:"manual"} },
  { id:"medium", name:"Medium", category:"Publishing", difficulty:"easy", deleteUrl:"https://medium.com/me/settings", gdprEmail:"privacy@medium.com", note:"Delete account from settings; stories can be exported first.", check:{type:"manual"} },
  { id:"quora", name:"Quora", category:"Social / Forums", difficulty:"easy", deleteUrl:"https://www.quora.com/settings/privacy", gdprEmail:"privacy@quora.com", note:"Delete account from privacy settings; 14-day grace period.", check:{type:"manual"} },
  { id:"tumblr", name:"Tumblr", category:"Social", difficulty:"easy", deleteUrl:"https://www.tumblr.com/settings/account", gdprEmail:"privacy@tumblr.com", note:"Delete account from settings; immediate and permanent.", check:{type:"manual"} },
  { id:"vimeo", name:"Vimeo", category:"Video", difficulty:"easy", deleteUrl:"https://vimeo.com/settings/goodbye/forever", gdprEmail:"privacy@vimeo.com", note:"Self-serve permanent deletion from settings.", check:{type:"manual"} },
  { id:"dailymotion", name:"Dailymotion", category:"Video", difficulty:"easy", deleteUrl:"https://www.dailymotion.com/settings/delete", gdprEmail:"privacy@dailymotion.com", note:"Delete account from settings page.", check:{type:"manual"} },
  { id:"soundcloud", name:"SoundCloud", category:"Music", difficulty:"easy", deleteUrl:"https://soundcloud.com/settings/account", gdprEmail:"privacy@soundcloud.com", note:"Delete account from account settings.", check:{type:"manual"} },
  { id:"evernote", name:"Evernote", category:"Productivity", difficulty:"easy", deleteUrl:"https://www.evernote.com/Deactivate.action", gdprEmail:"privacy@evernote.com", note:"Deactivate from account settings; data purged after deactivation.", check:{type:"manual"} },
  { id:"lastfm", name:"Last.fm", category:"Music", difficulty:"easy", deleteUrl:"https://www.last.fm/settings/account/delete", gdprEmail:"privacy@last.fm", note:"Self-serve deletion from account settings.", check:{type:"manual"} },
  { id:"dribbble", name:"Dribbble", category:"Design", difficulty:"easy", deleteUrl:"https://dribbble.com/account", gdprEmail:"privacy@dribbble.com", note:"Delete account from account settings.", check:{type:"manual"} },
  { id:"bitbucket", name:"Bitbucket", category:"Developer", difficulty:"easy", deleteUrl:"https://bitbucket.org/account/settings/", gdprEmail:"privacy@atlassian.com", note:"Managed via Atlassian account deletion.", check:{type:"manual"} },
  { id:"gitlab", name:"GitLab", category:"Developer", difficulty:"easy", deleteUrl:"https://gitlab.com/-/profile/account", gdprEmail:"dpo@gitlab.com", note:"Delete user account from profile settings.", check:{type:"manual"} },
  { id:"npm", name:"npm", category:"Developer", difficulty:"easy", deleteUrl:"https://www.npmjs.com/settings/profile", gdprEmail:"privacy@npmjs.com", note:"Delete account from npm profile settings.", check:{type:"manual"} },
  { id:"producthunt", name:"Product Hunt", category:"Community", difficulty:"easy", deleteUrl:"https://www.producthunt.com/my/settings/edit", gdprEmail:"privacy@producthunt.com", note:"Account deletion available in settings.", check:{type:"manual"} },

  // --- Medium (multi-step / support) ---
  { id:"instagram", name:"Instagram", category:"Social Networks", difficulty:"medium", deleteUrl:"https://www.instagram.com/accounts/remove/request/permanent/", gdprEmail:"privacy@meta.com", note:"Requires re-authentication and a reason; 30-day deactivation before permanent deletion.", check:{type:"manual"} },
  { id:"facebook", name:"Facebook", category:"Social Networks", difficulty:"medium", deleteUrl:"https://www.facebook.com/help/delete_account", gdprEmail:"privacy@meta.com", note:"Deletion scheduled after 30 days; download data first.", check:{type:"manual"} },
  { id:"x", name:"X (Twitter)", category:"Social Networks", difficulty:"medium", deleteUrl:"https://twitter.com/settings/deactivate", gdprEmail:"privacy@x.com", note:"Deactivate then 30-day window before permanent deletion.", check:{type:"manual"} },
  { id:"linkedin", name:"LinkedIn", category:"Professional", difficulty:"medium", deleteUrl:"https://www.linkedin.com/help/linkedin/answer/a1339364", gdprEmail:"privacy@linkedin.com", note:"Close account from settings; some data retained per policy.", check:{type:"manual"} },
  { id:"tiktok", name:"TikTok", category:"Social / Video", difficulty:"medium", deleteUrl:"https://support.tiktok.com/en/account-and-privacy/deleting-an-account/deleting-your-account", gdprEmail:"privacy@tiktok.com", note:"Delete from in-app settings; 30-day deactivation window.", check:{type:"manual"} },
  { id:"snapchat", name:"Snapchat", category:"Social", difficulty:"medium", deleteUrl:"https://accounts.snapchat.com/accounts/delete_account", gdprEmail:"privacy@snap.com", note:"Delete via accounts portal; 30-day reactivation window.", check:{type:"manual"} },
  { id:"steam", name:"Steam", category:"Gaming", difficulty:"medium", deleteUrl:"https://help.steampowered.com/en/wizard/HelpDeleteAccount", gdprEmail:"privacy@valvesoftware.com", note:"Requires support ticket; no purchases/refunds pending.", check:{type:"manual"} },
  { id:"ebay", name:"eBay", category:"Marketplace", difficulty:"medium", deleteUrl:"https://www.ebay.com/help/account/changing-account-settings/closing-account?id=4199", gdprEmail:"privacy@ebay.com", note:"Close account request; must have no pending transactions.", check:{type:"manual"} },
  { id:"paypal", name:"PayPal", category:"Finance", difficulty:"medium", deleteUrl:"https://www.paypal.com/myaccount/settings/closeaccount", gdprEmail:"dpo@paypal.com", note:"Close from settings; balance must be zero, no pending issues.", check:{type:"manual"} },
  { id:"uber", name:"Uber", category:"Transport", difficulty:"medium", deleteUrl:"https://help.uber.com/riders/article/delete-my-uber-account", gdprEmail:"privacy@uber.com", note:"Request deletion in app/privacy settings; 30-day window.", check:{type:"manual"} },
  { id:"airbnb", name:"Airbnb", category:"Travel", difficulty:"medium", deleteUrl:"https://www.airbnb.com/help/article/240", gdprEmail:"dpo@airbnb.com", note:"Deactivate/delete from account settings; payouts must be settled.", check:{type:"manual"} },
  { id:"booking", name:"Booking.com", category:"Travel", difficulty:"medium", deleteUrl:"https://www.booking.com/content/privacy.html", gdprEmail:"dataprotectionoffice@booking.com", note:"Request deletion via privacy contact/support.", check:{type:"manual"} },

  // --- Hard (GDPR email / support / no self-serve) ---
  { id:"adobe", name:"Adobe Creative Cloud", category:"Design / Software", difficulty:"hard", deleteUrl:"https://helpx.adobe.com/manage-account/using/delete-adobe-account.html", gdprEmail:"privacy@adobe.com", note:"Cancel active plan/teams first, then request deletion via support.", check:{type:"manual"} },
  { id:"amazon", name:"Amazon", category:"Marketplace", difficulty:"hard", deleteUrl:"https://www.amazon.com/privacy/data-deletion", gdprEmail:"privacy@amazon.com", note:"Request account closure via privacy/data deletion page; affects all Amazon services.", check:{type:"manual"} },
  { id:"netflix", name:"Netflix", category:"Entertainment", difficulty:"hard", deleteUrl:"https://help.netflix.com/en/node/100625", gdprEmail:"privacy@netflix.com", note:"Cancel membership then request data deletion via privacy contact.", check:{type:"manual"} },
  { id:"twitch", name:"Twitch", category:"Streaming", difficulty:"hard", deleteUrl:"https://www.twitch.tv/settings/profile", gdprEmail:"privacy@twitch.tv", note:"Disable account from settings; full deletion requires support/GDPR request.", check:{type:"manual"} },
  { id:"myfitnesspal", name:"MyFitnessPal", category:"Health & Fitness", difficulty:"hard", deleteUrl:"https://support.myfitnesspal.com/hc/en-us/articles/360032625431", gdprEmail:"privacy@myfitnesspal.com", note:"Deletion requires in-app flow plus confirmation; data removal may take up to 30 days.", check:{type:"manual"} },
  { id:"strava", name:"Strava", category:"Health & Fitness", difficulty:"hard", deleteUrl:"https://www.strava.com/athlete/delete_your_account", gdprEmail:"dpo@strava.com", note:"Request deletion; downloads/activities removed permanently.", check:{type:"manual"} },
  { id:"yahoo", name:"Yahoo", category:"Email / Portal", difficulty:"hard", deleteUrl:"https://login.yahoo.com/account/delete-user", gdprEmail:"gdpr@yahooinc.com", note:"Account termination affects all Yahoo services; delayed deletion window.", check:{type:"manual"} },
  { id:"wordpress", name:"WordPress.com", category:"Publishing", difficulty:"hard", deleteUrl:"https://wordpress.com/me/account/close", gdprEmail:"privacypolicyupdates@automattic.com", note:"Close account after removing sites; some content may persist.", check:{type:"manual"} },
  { id:"zoom", name:"Zoom", category:"Communication", difficulty:"hard", deleteUrl:"https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0063157", gdprEmail:"privacy@zoom.us", note:"Terminate account from profile; paid licenses must be cancelled first.", check:{type:"manual"} },
  { id:"walmart", name:"Walmart", category:"Retail", difficulty:"hard", deleteUrl:"https://www.walmart.com/account/delete", gdprEmail:"privacy@walmart.com", note:"Request deletion via privacy portal; identity verification required.", check:{type:"manual"} },
];
