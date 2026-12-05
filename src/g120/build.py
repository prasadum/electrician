#!/usr/bin/env python3
"""Assemble G120 Studio Part 1 into one offline HTML file."""
import os
D=os.path.dirname(os.path.abspath(__file__))
OUT=os.path.join(D,'..','..','G120_P1_System_Map_and_Drive.html')
rd=lambda f:open(os.path.join(D,f),encoding='utf-8').read()
css=rd('fonts.css')+'\n'+rd('g120.css')
js='\n'.join(rd(f) for f in ['sim.js','views.js','iop.js','draw.js','app.js','content_a.js','content_b.js','content_c.js','content_d.js','content_e.js'])
html=f"""<!doctype html>
<html lang="en"><head><script>try{{if(!localStorage.getItem('nsti_profile')&&!localStorage.getItem('nsti_admin'))location.replace('index.html')}}catch(e){{}}</script><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="color-scheme" content="light dark"><meta name="theme-color" content="#1858c8">
<title>G120 Studio · Part 1</title>
<style>{css}</style></head><body>
<noscript>This module needs JavaScript.</noscript>
<script>{js}</script></body></html>"""
open(OUT,'w',encoding='utf-8').write(html)
print(OUT, len(html.encode())//1024,'KB')
