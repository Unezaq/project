#!/usr/bin/env python3
"""
Website Downloader Script
Downloads HTML, CSS, JS, and other resources from a website with authentication support
"""

import os
import re
import requests
from urllib.parse import urljoin, urlparse, unquote
from bs4 import BeautifulSoup
from pathlib import Path
import time

class WebsiteDownloader:
    def __init__(self, base_url, login_url, email, password):
        self.base_url = base_url.rstrip('/')
        self.login_url = login_url
        self.email = email
        self.password = password
        self.session = requests.Session()
        self.session.headers.update({
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        })
        self.downloaded_urls = set()
        self.output_dir = 'downloaded_website'
        
    def login(self):
        """Attempt to login to the website"""
        print(f"[*] Attempting to login to {self.login_url}...")
        
        try:
            # First, get the login page to extract any CSRF tokens
            response = self.session.get(self.login_url)
            soup = BeautifulSoup(response.text, 'html.parser')
            
            # Look for CSRF token
            csrf_token = None
            csrf_input = soup.find('input', {'name': re.compile(r'csrf|token', re.I)})
            if csrf_input:
                csrf_token = csrf_input.get('value')
                print(f"[+] Found CSRF token: {csrf_token[:20]}...")
            
            # Prepare login data
            login_data = {
                'email': self.email,
                'password': self.password
            }
            
            if csrf_token:
                login_data['csrf_token'] = csrf_token
            
            # Attempt login
            response = self.session.post(self.login_url, data=login_data, allow_redirects=True)
            
            # Check if login was successful
            if response.status_code == 200:
                if 'logout' in response.text.lower() or 'dashboard' in response.text.lower():
                    print("[+] Login successful!")
                    return True
                else:
                    print("[!] Login may have failed - no logout/dashboard found")
                    print(f"[!] Response URL: {response.url}")
                    return True  # Continue anyway
            else:
                print(f"[!] Login failed with status code: {response.status_code}")
                return False
                
        except Exception as e:
            print(f"[!] Login error: {e}")
            return False
    
    def sanitize_filename(self, url):
        """Convert URL to safe filename"""
        parsed = urlparse(url)
        path = unquote(parsed.path)
        
        if not path or path == '/':
            return 'index.html'
        
        # Remove leading slash
        path = path.lstrip('/')
        
        # If no extension, assume HTML
        if not os.path.splitext(path)[1]:
            path = os.path.join(path, 'index.html')
        
        return path
    
    def download_file(self, url, save_path):
        """Download a single file"""
        try:
            if url in self.downloaded_urls:
                return True
            
            print(f"[*] Downloading: {url}")
            response = self.session.get(url, timeout=30)
            
            if response.status_code == 200:
                # Create directory if needed
                os.makedirs(os.path.dirname(save_path), exist_ok=True)
                
                # Write file
                with open(save_path, 'wb') as f:
                    f.write(response.content)
                
                self.downloaded_urls.add(url)
                print(f"[+] Saved: {save_path}")
                return True
            else:
                print(f"[!] Failed to download {url}: Status {response.status_code}")
                return False
                
        except Exception as e:
            print(f"[!] Error downloading {url}: {e}")
            return False
    
    def extract_resources(self, html_content, page_url):
        """Extract all resource URLs from HTML"""
        soup = BeautifulSoup(html_content, 'html.parser')
        resources = []
        
        # CSS files
        for link in soup.find_all('link', rel='stylesheet'):
            href = link.get('href')
            if href:
                resources.append(('css', urljoin(page_url, href)))
        
        # JavaScript files
        for script in soup.find_all('script', src=True):
            src = script.get('src')
            if src:
                resources.append(('js', urljoin(page_url, src)))
        
        # Images
        for img in soup.find_all('img', src=True):
            src = img.get('src')
            if src:
                resources.append(('img', urljoin(page_url, src)))
        
        # Background images in style attributes
        for tag in soup.find_all(style=True):
            style = tag.get('style')
            urls = re.findall(r'url\(["\']?([^"\')]+)["\']?\)', style)
            for url in urls:
                resources.append(('img', urljoin(page_url, url)))
        
        # Favicon
        for link in soup.find_all('link', rel=re.compile(r'icon', re.I)):
            href = link.get('href')
            if href:
                resources.append(('icon', urljoin(page_url, href)))
        
        # Fonts
        for link in soup.find_all('link', href=re.compile(r'\.(woff|woff2|ttf|eot|otf)', re.I)):
            href = link.get('href')
            if href:
                resources.append(('font', urljoin(page_url, href)))
        
        return resources
    
    def update_html_paths(self, html_content, page_url):
        """Update resource paths in HTML to local paths"""
        soup = BeautifulSoup(html_content, 'html.parser')
        
        # Update CSS links
        for link in soup.find_all('link', href=True):
            old_href = link['href']
            absolute_url = urljoin(page_url, old_href)
            if absolute_url.startswith(self.base_url):
                new_path = self.sanitize_filename(absolute_url)
                link['href'] = '/' + new_path
        
        # Update JS scripts
        for script in soup.find_all('script', src=True):
            old_src = script['src']
            absolute_url = urljoin(page_url, old_src)
            if absolute_url.startswith(self.base_url):
                new_path = self.sanitize_filename(absolute_url)
                script['src'] = '/' + new_path
        
        # Update images
        for img in soup.find_all('img', src=True):
            old_src = img['src']
            absolute_url = urljoin(page_url, old_src)
            if absolute_url.startswith(self.base_url):
                new_path = self.sanitize_filename(absolute_url)
                img['src'] = '/' + new_path
        
        return str(soup)
    
    def download_website(self):
        """Main function to download entire website"""
        print(f"\n{'='*60}")
        print(f"Website Downloader")
        print(f"{'='*60}\n")
        
        # Login first
        if not self.login():
            print("[!] Continuing without authentication...")
        
        time.sleep(1)
        
        # Create output directory
        os.makedirs(self.output_dir, exist_ok=True)
        print(f"\n[*] Output directory: {os.path.abspath(self.output_dir)}\n")
        
        # Download main page
        print(f"[*] Downloading main page: {self.base_url}")
        try:
            response = self.session.get(self.base_url)
            
            if response.status_code != 200:
                print(f"[!] Failed to access main page: Status {response.status_code}")
                return False
            
            html_content = response.text
            
            # Extract all resources
            print("\n[*] Extracting resources...")
            resources = self.extract_resources(html_content, self.base_url)
            print(f"[+] Found {len(resources)} resources\n")
            
            # Download all resources
            for resource_type, url in resources:
                if url.startswith(self.base_url) or url.startswith('http'):
                    file_path = os.path.join(self.output_dir, self.sanitize_filename(url))
                    self.download_file(url, file_path)
                    time.sleep(0.1)  # Be nice to the server
            
            # Update HTML paths and save
            print("\n[*] Updating HTML paths...")
            updated_html = self.update_html_paths(html_content, self.base_url)
            
            index_path = os.path.join(self.output_dir, 'index.html')
            with open(index_path, 'w', encoding='utf-8') as f:
                f.write(updated_html)
            
            print(f"[+] Saved main page: {index_path}")
            
            print(f"\n{'='*60}")
            print(f"[+] Download complete!")
            print(f"[+] Total files downloaded: {len(self.downloaded_urls) + 1}")
            print(f"[+] Location: {os.path.abspath(self.output_dir)}")
            print(f"{'='*60}\n")
            
            return True
            
        except Exception as e:
            print(f"[!] Error: {e}")
            return False


def main():
    # Configuration
    BASE_URL = "https://germanquizmaster.me"
    LOGIN_PATH = "https://germanquizmaster.me/auth"
    EMAIL = "abdellahselmani@gmail.com"  # Fixed: removed space
    PASSWORD = "Selmani@!12"  # Fixed: removed space
    
    # Create downloader instance
    downloader = WebsiteDownloader(BASE_URL, LOGIN_PATH, EMAIL, PASSWORD)
    
    # Download website
    success = downloader.download_website()
    
    if success:
        print("[*] You can now open 'downloaded_website/index.html' in your browser")
    else:
        print("[!] Download failed")


if __name__ == "__main__":
    main()
