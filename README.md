# portfolio-website

## Instagram feed

The `#social` section reads recent posts through the server's `/api/instagram` endpoint. The server uses Meta's Instagram API with Unified login, discovers the assigned `yusufkhan_patanmayana` account, and caches its media for 15 minutes. Set `INSTAGRAM_ACCESS_TOKEN` as a private server environment variable after granting `instagram_basic` access to that account. Never put the token in client code or commit it.

The feed shows an Instagram profile link when the API is unavailable. The lifetime and renewal method of a Unified login token depend on its configuration, so monitor its validity in Meta. LinkedIn personal posts require the restricted `r_member_social` permission, so the social section links to the LinkedIn profile until that access is approved.
