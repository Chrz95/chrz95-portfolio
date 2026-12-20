# Privacy Policy for StreamShelf

**Last updated 20 December 2026**

Christos Zacharioudakis develops StreamShelf for Android. You can use it without a StreamShelf account. For privacy questions or requests, email [chrz1995@gmail.com](mailto:chrz1995@gmail.com).

StreamShelf builds your library on your device. It connects directly to the sources you add. The developer does not operate a server that receives your library or sign-in credentials.

## Files and activity on your device

When you add a device folder, Android grants StreamShelf read access to that folder and its subfolders. StreamShelf reads file names, paths, media details, artwork and subtitles to build your library and play files. Scans and artwork updates can continue in the background.

The app stores the library index, thumbnails, preferences, favourites, playlists and playback progress on your device. It buffers media during playback and can prepare compatible copies for casting. Downloads stay in private app storage for offline use. Android media controls and notifications may display titles and artwork on your lock screen.

## Saved servers and Google Drive

StreamShelf protects saved credentials using Android Keystore. Depending on the connection, these may include passwords, SSH keys and OAuth credentials. Your chosen server receives authentication and file requests when you browse, scan, stream or download. Network services can see your IP address and may log requests.

- **Server connections.** SFTP checks the server key you approve. Standard FTP and WebDAV over plain HTTP can expose credentials and media to others on the network. Prefer SFTP or HTTPS WebDAV. SMB protection depends on your server and connection settings.
- **Google Drive.** If you connect Drive, StreamShelf uses read-only access to list folders, read file details and retrieve media. Google processes these requests and any token refreshes. The app uses Drive data for your library and playback, including downloads and casting. You can revoke access through your [Google Account connections](https://myaccount.google.com/connections).

## Film and series information

StreamShelf checks for descriptions and artwork alongside your media. When online lookup is enabled in the app build, automatic updates and manual searches can send titles derived from file or folder names, release years, search terms and identifiers to The Movie Database (TMDB). StreamShelf downloads and caches matching details and posters. See the [TMDB privacy policy](https://www.themoviedb.org/privacy-policy).

## Casting and other players

StreamShelf searches your local network for compatible receivers. When you cast, the selected receiver can access the media stream and details such as the title. Local streams can use unencrypted HTTP. Cast only on a trusted network and stop the session when you finish.

Google’s Cast SDK collects anonymised information about app use and interactions with Cast devices to improve casting. See [Google’s Cast data disclosure](https://developers.google.com/cast/docs/android_sender/data_disclosure).

If you open a file in another player or viewer, StreamShelf grants that app read access to the selected file. The receiving app handles it under its own privacy policy.

## Advertising and privacy choices

Versions with advertising enabled can display Google AdMob banners. Google’s consent tool checks which choices apply before production ads load. You can turn off **Show banner ads** under **Settings → Advertising**. Where available, **Ad privacy choices** lets you review your consent.

Google’s Mobile Ads SDK can collect and share your IP address, interactions with the app and ads, diagnostic information, and device or account identifiers such as the Android advertising ID. Google uses this information for advertising, measurement and fraud prevention. Your IP address can indicate your approximate location. See [Google’s Mobile Ads data disclosure](https://developers.google.com/admob/android/privacy/play-data-disclosure) and [Google’s privacy policy](https://policies.google.com/privacy).

## Backups and diagnostics

Automatic Android app backup is disabled. If you export a password-encrypted backup, it includes **saved sources and credentials**, preferences, favourites, playlists, playback progress, manually selected metadata and covers. Downloads and rebuildable caches are excluded. Protect the file and password. If you choose cloud storage, that provider holds the exported file.

StreamShelf keeps the latest cast crash report in private app storage. It includes technical details such as app version, Android version and error type. StreamShelf does not automatically send this report to the developer. You can view, copy or clear it under **Settings → Chromecast → Last cast crash report**. Review any details before sharing them.

## Retention and deletion

- Remove offline copies in **Downloads**. In the artwork and metadata settings, you can clear cached thumbnails and details or reset manual selections.
- Clear StreamShelf’s app storage or uninstall the app to remove local settings, credentials, library data and downloads. This leaves original files in your device folders and remote sources intact.
- Delete exported backups separately wherever you saved them. Removing a connection from StreamShelf does not revoke credentials at the provider.

External services apply their own retention and deletion policies. If you contact the developer, your email address and message are used to handle your request. For access, correction or deletion requests, contact [chrz1995@gmail.com](mailto:chrz1995@gmail.com).

Changes to this policy will appear here with a revised date.
