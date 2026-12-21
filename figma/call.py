import json, subprocess, sys
def call(code, desc):
    args={"fileKey":"RDrc5ZhgHVl8TnO6Q6fnXs","code":code,"description":desc,"skillNames":"resource:figma-use,resource:figma-generate-library"}
    r=subprocess.run(["/opt/hatch/bin/figma","call-tool","--name","use_figma","--arguments-json",json.dumps(args)],capture_output=True,text=True,timeout=300)
    print(r.stdout[-6000:]); print(r.stderr[-2000:],file=sys.stderr)
    return r
if __name__=="__main__":
    call(open(sys.argv[1]).read(), sys.argv[2])
