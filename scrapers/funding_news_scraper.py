import requests
from bs4 import BeautifulSoup
import pandas as pd
import json
import time

def scrape_funding_news():
    print("[SCRAPER] Starting Funding News Crawler...")
    # Scrape TechCrunch Startups section
    url = "https://techcrunch.com/category/startups/"
    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36"
    }

    try:
        response = requests.get(url, headers=headers, timeout=10)
        if response.status_code != 200:
            print(f"[ERROR] Failed to connect to news feed. Status code: {response.status_code}")
            return None
        
        soup = BeautifulSoup(response.text, 'html.parser')
        articles = soup.find_all('h2', class_='post-block__title')
        
        news_items = []
        for art in articles[:10]:
            a_tag = art.find('a')
            if a_tag:
                title = a_tag.text.strip()
                link = a_tag['href']
                
                # Check for funding keywords
                title_lower = title.lower()
                if any(x in title_lower for x in ['raise', 'raises', 'funding', 'round', 'secures', 'closes', 'valuation', 'backed', 'million', 'billion', 'venture']):
                    news_items.append({
                        "title": title,
                        "url": link,
                        "source": "TechCrunch",
                        "published_at": time.strftime("%Y-%m-%d %H:%M:%S")
                    })

        df = pd.DataFrame(news_items)
        print(f"[SCRAPER] Extracted {len(df)} funding news headlines.")
        print(df.to_string())
        
        # Save as CSV
        df.to_csv("funding_news.csv", index=False)
        print("[SCRAPER] Saved news entries to funding_news.csv")
        return df

    except Exception as e:
        print(f"[ERROR] News crawler failed: {str(e)}")
        return None

if __name__ == "__main__":
    scrape_funding_news()
