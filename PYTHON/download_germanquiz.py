#!/usr/bin/env python3
"""
Script to download content from germanquizmaster.me after authentication
Handles encrypted/protected content with login credentials
"""

import requests
from bs4 import BeautifulSoup
import os
import json
from urllib.parse import urljoin, urlparse
import time

class GermanQuizDownloader:
    def __init__(self, email, password):
        self.email = email
        self.password = password
        self.session = requests.Session()
        self.base_url = "https://germanquizmaster.me"
        self.download_dir = "germanquiz_downloads"
        
        # Set headers to mimic a real browser
        self.session.headers.update({
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
            'Accept-Language': 'en-US,en;q=0.5',
            'Accept-Encoding': 'gzip, deflate, br',
            'Connection': 'keep-alive',
            'Upgrade-Insecure-Requests': '1'
        })
        
    def login(self):
        """Authenticate with the website"""
        print(f"[*] Attempting to login to {self.base_url}...")
        
        try:
            # First, get the login page to extract any CSRF tokens or form data
            login_page = self.session.get(f"{self.base_url}/login", timeout=10)
            print(f"[*] Login page status: {login_page.status_code}")
            
            soup = BeautifulSoup(login_page.text, 'html.parser')
            
            # Look for login form
            login_form = soup.find('form')
            
            # Prepare login data
            login_data = {
                'email': self.email,
                'password': self.password
            }
            
            # Check for CSRF token or other hidden fields
            if login_form:
                hidden_inputs = login_form.find_all('input', type='hidden')
                for hidden in hidden_inputs:
                    name = hidden.get('name')
                    value = hidden.get('value', '')
                    if name:
                        login_data[name] = value
                        print(f"[*] Found hidden field: {name}")
            
            # Attempt login
            login_response = self.session.post(
                f"{self.base_url}/login",
                data=login_data,
                timeout=10,
                allow_redirects=True
            )
            
            print(f"[*] Login response status: {login_response.status_code}")
            
            # Check if login was successful
            if 'logout' in login_response.text.lower() or 'dashboard' in login_response.text.lower():
                print("[+] Login successful!")
                return True
            else:
                print("[-] Login may have failed. Checking cookies...")
                print(f"[*] Cookies: {self.session.cookies.get_dict()}")
                
                # Sometimes login succeeds even without obvious indicators
                if len(self.session.cookies) > 0:
                    print("[+] Session cookies found, proceeding...")
                    return True
                    
                return False
                
        except requests.exceptions.RequestException as e:
            print(f"[-] Error during login: {e}")
            return False
    
    def download_page(self, url, filename=None):
        """Download a specific page"""
        try:
            print(f"[*] Downloading: {url}")
            response = self.session.get(url, timeout=10)
            
            if response.status_code == 200:
                if not filename:
                    # Generate filename from URL
                    parsed = urlparse(url)
                    filename = parsed.path.strip('/').replace('/', '_') or 'index'
                    filename += '.html'
                
                filepath = os.path.join(self.download_dir, filename)
                
                with open(filepath, 'w', encoding='utf-8') as f:
                    f.write(response.text)
                
                print(f"[+] Saved: {filepath}")
                return response.text
            else:
                print(f"[-] Failed to download {url}: Status {response.status_code}")
                return None
                
        except Exception as e:
            print(f"[-] Error downloading {url}: {e}")
            return None
    
    def discover_pages(self):
        """Discover available pages after login"""
        print("[*] Discovering available pages...")
        
        try:
            # Get the main dashboard or home page
            response = self.session.get(self.base_url, timeout=10)
            soup = BeautifulSoup(response.text, 'html.parser')
            
            # Find all links
            links = set()
            for link in soup.find_all('a', href=True):
                href = link['href']
                full_url = urljoin(self.base_url, href)
                
                # Only include links from the same domain
                if self.base_url in full_url:
                    links.add(full_url)
            
            print(f"[+] Found {len(links)} links")
            return list(links)
            
        except Exception as e:
            print(f"[-] Error discovering pages: {e}")
            return []
    
    def download_all(self):
        """Download all accessible content"""
        # Create download directory
        os.makedirs(self.download_dir, exist_ok=True)
        
        # Login first
        if not self.login():
            print("[-] Login failed. Cannot proceed.")
            return
        
        # Download main page
        self.download_page(self.base_url, 'index.html')
        
        # Discover and download other pages
        pages = self.discover_pages()
        
        for i, page_url in enumerate(pages[:20]):  # Limit to first 20 pages
            time.sleep(1)  # Be polite, don't hammer the server
            self.download_page(page_url)
        
        print(f"\n[+] Download complete! Files saved in '{self.download_dir}' directory")
        
        # Save session info
        session_file = os.path.join(self.download_dir, 'session_info.json')
        with open(session_file, 'w') as f:
            json.dump({
                'cookies': self.session.cookies.get_dict(),
                'base_url': self.base_url
            }, f, indent=2)
        print(f"[+] Session info saved to {session_file}")


def main():
    # Credentials
    EMAIL = "abdellah.selmani@gmail.com"
    PASSWORD = "Selmani@!12"
    
    print("=" * 60)
    print("German Quiz Master Downloader")
    print("=" * 60)
    
    # Create downloader instance
    downloader = GermanQuizDownloader(EMAIL, PASSWORD)
    
    # Start download process
    downloader.download_all()


if __name__ == "__main__":
    main()
