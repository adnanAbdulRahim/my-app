import urllib.request
urls = [
    'https://www.reddit.com/r/reactjs.json?raw_json=1&limit=10',
    'https://api.allorigins.win/raw?url=https://www.reddit.com/r/reactjs.json?raw_json=1&limit=10',
    'https://r.jina.ai/http://https://www.reddit.com/r/reactjs.json?raw_json=1&limit=10',
]
for url in urls:
    print('URL', url)
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    try:
        with urllib.request.urlopen(req, timeout=20) as r:
            print('STATUS', r.status)
            print('CT', r.getheader('Content-Type'))
            print(r.read(200)[:200])
    except Exception as e:
        print(type(e).__name__, e)
    print('---')
