import requests
from bs4 import BeautifulSoup
import pandas as pd
import json
import time

def scrape_ai_companies():
    print("[SCRAPER] Starting AI Company Discovery Job...")
    url = "https://news.ycombinator.com/show"
    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36"
    }

    try:
        response = requests.get(url, headers=headers, timeout=10)
        if response.status_code != 200:
            print(f"[ERROR] Failed to fetch target. Status code: {response.status_code}")
            return None
        
        soup = BeautifulSoup(response.text, 'html.parser')
        story_links = soup.find_all('span', class_='titleline')
        
        discovered = []
        for link in story_links[:15]:  # Process top 15 show entries
            a_tag = link.find('a')
            if a_tag:
                title = a_tag.text
                href = a_tag['href']
                
                # Check if it relates to AI/ML
                title_lower = title.lower()
                if any(x in title_lower for x in ['ai', 'gpt', 'llm', 'model', 'agent', 'neural', 'learning', 'prompt', 'chat']):
                    discovered.append({
                        "name": title.split(":")[0].replace("Show HN", "").strip(),
                        "tagline": title.split(":")[-1].strip(),
                        "url": href,
                        "discovered_at": time.strftime("%Y-%m-%d %H:%M:%S")
                    })
        
        # Format as Pandas DataFrame
        df = pd.DataFrame(discovered)
        print(f"[SCRAPER] Discovered {len(df)} AI companies in this execution run.")
        print(df.to_string())
        
        # Save as JSON export
        df.to_json("discovered_companies.json", orient="records", indent=2)
        print("[SCRAPER] Saved discoveries to discovered_companies.json")
        return df

    except Exception as e:
        print(f"[ERROR] Scraper encountered an exception: {str(e)}")
        return None

if __name__ == "__main__":
    scrape_ai_companies()
