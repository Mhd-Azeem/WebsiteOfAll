import os,json,re,subprocess,tempfile,pathlib,zipfile,hashlib,urllib.request
from datetime import datetime,timezone
OWNER="Mhd-Azeem"
ROOT=pathlib.Path(".")
EXCLUDED=set("team-maestro az-launcher azfb azeem-mhd exam-portal az-portfolio aztechnova customerfb jiosaavn-api".split())
def gh(*args):
    return subprocess.check_output(["gh",*args],text=True)
def pages(path):
    return json.loads(gh("api","--paginate","--slurp",path))
def rows(path,key=None):
    return [x for p in pages(path) for x in (p[key] if key else p)]
def allowed(repo,name):
    return repo.lower() not in EXCLUDED and (repo.lower()!="webtoapp" or bool(re.search(r"az.?car.?3d|akurana|colombo",name,re.I)) and not re.search(r"webtoapp|custom|template|smoke",name,re.I))
def platform(name):
    n=name.lower()
    if n.endswith(".apk"): return "Android"
    if n.endswith((".exe",".msi",".msix")) or n.endswith(".zip") and re.search("windows|win64|win32|desktop",n): return "Windows"
def identity(name):
    return re.sub(r"[^a-z0-9]+","-",re.sub(r"(?i)(?:[-_. ](?:v?\d+(?:\.\d+)+|[a-f0-9]{40}|android|windows|win64|x64|arm64|release|debug|signed|setup|installer|portable|full))+$","",pathlib.Path(name).stem).lower()).strip("-")
def metadata(path):
    out=subprocess.check_output(["aapt","dump","badging",str(path)],text=True,errors="replace")
    pkg=re.search(r"package: name='([^']+)'",out)
    label=re.search(r"application-label:'([^']+)'",out)
    icons=re.findall(r"application-icon-(\d+):'([^']+)'",out)
    icon=""
    if icons:
        with zipfile.ZipFile(path) as z:
            for _,p in sorted(icons,key=lambda x:int(x[0]),reverse=True):
                if p.lower().endswith((".png",".webp",".jpg")):
                    b=z.read(p); ext=pathlib.Path(p).suffix
                    dest=ROOT/"icons"/("real-"+hashlib.sha256(b).hexdigest()[:24]+ext)
                    dest.write_bytes(b);icon="./"+str(dest);break
    return pkg.group(1) if pkg else "",label.group(1) if label else "",icon
apps={}
pending=[]
def add(repo,name,url,size,date,tag,local=None):
    p=platform(name)
    if not p or not allowed(repo,name):return
    key=identity(name); title=key.replace("-"," ").title(); icon=""
    if repo.lower()=="webtoapp":
        edition="akurana" if "akurana" in name.lower() else "colombo"
        key="car-"+edition;title="AZ Car 3D "+edition.title()
    if p=="Android" and local:
        try:
            pkg,label,icon=metadata(local)
            if repo.lower()!="webtoapp" and pkg:key=pkg
            if label and repo.lower()!="webtoapp":title=label
        except Exception as e: print("APK metadata unavailable",name,e)
    aid="auto-"+re.sub("[^a-z0-9-]","-",repo.lower()+"-"+key.lower())
    a=apps.setdefault(aid,{"id":aid,"repo":repo,"name":title,"icon":"","symbol":"","tone":"teal","label":"APPLICATION","category":"Application","filters":["tools"],"short":title,"description":title,"features":[],"release":{"assets":[],"history":[],"date":date,"tag":tag,"prerelease":False}})
    if icon:a["icon"]=icon
    a["filters"]=sorted(set(a["filters"]+[p.lower()]))
    f={"name":name,"url":url,"size":size,"date":date,"tag":tag}
    a["release"]["history"].append(f)
    old=next((x for x in a["release"]["assets"] if platform(x["name"])==p),None)
    if not old or date>old["date"]:
        if old:a["release"]["assets"].remove(old)
        a["release"]["assets"].append(f)
    a["release"]["date"]=max(a["release"]["date"],date)
for repo in rows(f"users/{OWNER}/repos?per_page=100&type=owner"):
    name=repo["name"]
    if repo["private"] or repo["archived"] or repo["fork"] or name.lower() in EXCLUDED:continue
    full=OWNER+"/"+name
    for r in rows(f"repos/{full}/releases?per_page=100"):
        if r["draft"] or r["prerelease"]:continue
        for f in r["assets"]:
            n=f["name"]
            if f["state"]!="uploaded" or not platform(n) or not allowed(name,n):continue
            if re.search("unsigned|unaligned",n,re.I):continue
            with tempfile.TemporaryDirectory() as d:
                local=None
                if platform(n)=="Android":
                    local=pathlib.Path(d)/"app.apk"
                    subprocess.run(["gh","release","download",r["tag_name"],"-R",full,"-p",n,"-O",str(local)],check=True)
                add(name,n,f["browser_download_url"],f["size"],r["published_at"],r["tag_name"],local)
    # Actions artifacts are inventoried separately: no expiring ZIP is presented as an installable APK.
    for f in rows(f"repos/{full}/actions/artifacts?per_page=100","artifacts"):
        if not f["expired"] and allowed(name,f["name"]):
            pending.append({"repo":name,"name":f["name"],"run":f["workflow_run"]["id"],"created":f["created_at"]})
(ROOT/"discovered.json").write_text(json.dumps({"schema":1,"apps":list(apps.values()),"pending":pending},indent=2))
