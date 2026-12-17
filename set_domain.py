import sys,glob,re
d=sys.argv[1].rstrip('/');u=[]
for f in glob.glob('*.html'):
    if f=='404.html':continue
    url=d+'/'+('' if f=='index.html' else f);u.append(url)
    h=re.sub(r'<link rel="canonical"[^>]*><meta property="og:url"[^>]*>','',open(f,encoding='utf-8').read())
    open(f,'w',encoding='utf-8').write(h.replace('</title>',f'</title><link rel="canonical" href="{url}"><meta property="og:url" content="{url}">'))
open('sitemap.xml','w').write('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+''.join(f'<url><loc>{x}</loc></url>' for x in u)+'</urlset>')
open('robots.txt','w').write(f'User-agent: *\nAllow: /\nSitemap: {d}/sitemap.xml\n')
