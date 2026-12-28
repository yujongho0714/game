import json,glob,subprocess
d=json.load(open(glob.glob('/tmp/claude-tool-results/*/toolu_018yPztKiz1UwtF1XBHok39Z*')[0]))
print(d['status_counts'],d['generation_links_note'][:500])
names=dict(zip("OapEw6aXWykhPchCrAkt eRL7QY589yA2CNm8H3gY YYkT6muUX0A687eckxm3 sKGD7kunndUMwCn88wOT wQrpWAB8GrOncXnHdXLN 8wUqMxtFVig2yb1fOo6k MQgN3Ucu7ZqQIcaAD1FS JYve88OWUPHzP5ddE7ip oAXmyrbllW4ZmeL59cKo JX5k434QYv5tP22xWwiR".split(),"pour plop flip sizzle bag drop scrape cash broth street".split()))
for g in d['generation_links']:
    n=names[g['generation_id']]
    for u in (g['download_url'],g.get('fallback_download_url')):
        if not u: continue
        r=subprocess.run(['curl','-sSL','-o','n_'+n+'.src','-w','%{http_code} %{size_download} %{content_type}',u],capture_output=True,text=True)
        print(n,u.split('/')[2],r.stdout,r.stderr[:150])
        if r.stdout.startswith('200'): break
