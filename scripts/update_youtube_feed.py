#!/usr/bin/env python3
"""Refresh the public AVIOIVA YouTube channel feeds without a YouTube API key."""
import json
import re
import sys
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timezone

CHANNELS = [
    {"key": "english", "name": "AVIOIVA", "language": "English", "url": "https://www.youtube.com/@AVIOIVA"},
    {"key": "bengali", "name": "AVIOIVA বাংলা", "language": "বাংলা", "url": "https://www.youtube.com/@avioiva_bangla"},
]
ATOM = "{http://www.w3.org/2005/Atom}"
YT = "{http://www.youtube.com/xml/schemas/2015}"

def fetch(url):
    request = urllib.request.Request(
        url,
        headers={"User-Agent": "Mozilla/5.0 (compatible; AVIOIVAFeedBot/1.0)", "Accept-Language": "en-US,en;q=0.9"},
    )
    with urllib.request.urlopen(request, timeout=25) as response:
        return response.read()

def channel_id(channel):
    html = fetch(channel["url"]).decode("utf-8", "replace")
    patterns = [
        r'"channelId"\s*:\s*"(UC[\w-]{22})"',
        r'<meta[^>]+itemprop=["\']channelId["\'][^>]+content=["\'](UC[\w-]{22})["\']',
        r'<link[^>]+rel=["\']canonical["\'][^>]+href=["\']https://www\.youtube\.com/channel/(UC[\w-]{22})',
    ]
    for pattern in patterns:
        match = re.search(pattern, html)
        if match:
            return match.group(1)
    raise RuntimeError("Could not resolve channel ID for " + channel["name"])

def channel_videos(channel):
    cid = channel_id(channel)
    xml_data = fetch("https://www.youtube.com/feeds/videos.xml?channel_id=" + cid)
    root = ET.fromstring(xml_data)
    videos = []
    for entry in root.findall(ATOM + "entry")[:2]:
        video_id = entry.findtext(YT + "videoId", default="").strip()
        title = entry.findtext(ATOM + "title", default="").strip()
        published = entry.findtext(ATOM + "published", default="").strip()
        link = entry.find(ATOM + "link")
        if not video_id or not title:
            continue
        videos.append({
            "id": video_id,
            "title": title,
            "url": "https://www.youtube.com/watch?v=" + video_id,
            "thumbnail": "https://i.ytimg.com/vi/" + video_id + "/hqdefault.jpg",
            "published": published,
        })
    return {
        "key": channel["key"],
        "name": channel["name"],
        "language": channel["language"],
        "url": channel["url"],
        "videos": videos,
    }

def main():
    output = {"generatedAt": datetime.now(timezone.utc).isoformat(), "channels": []}
    errors = []
    for channel in CHANNELS:
        try:
            output["channels"].append(channel_videos(channel))
        except Exception as exc:
            errors.append(channel["name"] + ": " + str(exc))
    if not output["channels"]:
        raise RuntimeError("No channel feed could be refreshed. " + "; ".join(errors))
    if errors:
        raise RuntimeError("Feed refresh incomplete; keeping the previous JSON file. " + "; ".join(errors))
    with open("data/youtube-videos.json", "w", encoding="utf-8") as file:
        json.dump(output, file, ensure_ascii=False, indent=2)
        file.write("\n")
    print("Updated " + str(sum(len(c["videos"]) for c in output["channels"])) + " videos across " + str(len(output["channels"])) + " channels.")

if __name__ == "__main__":
    main()
