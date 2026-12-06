#!/usr/bin/env python3
"""Creates sitemap.xml and the Sitemap line of robots.txt for your real domain.
Usage:  python3 make-sitemap.py https://your-domain.example/   (include the folder if the site is in one, e.g. https://user.github.io/repo/)"""
import sys,datetime
if len(sys.argv)<2 or not sys.argv[1].startswith('https://'): sys.exit('Give the full https:// address of the site.')
b=sys.argv[1].rstrip('/')+'/'; d=datetime.date.today().isoformat()
pages=['','privacy.html','terms.html','cookies.html','refunds.html','contact.html']
x='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join(f'<url><loc>{b+p}</loc><lastmod>{d}</lastmod></url>\n' for p in pages)+'</urlset>\n'
open('sitemap.xml','w').write(x)
r=open('robots.txt').read().split('# Add the line below')[0]
open('robots.txt','w').write(r+'Sitemap: '+b+'sitemap.xml\n')
print('sitemap.xml and robots.txt written for',b)
