// PullProof core logic — pure functions, testable in Node and browser.
(function (root) {
  function norm(s){return String(s||'').trim().toUpperCase().replace(/[^A-Z0-9]/g,'');}
  function parseInventory(text){
    return String(text||'').split(/\n+/).map(l=>l.trim()).filter(Boolean).map((line,i)=>{
      const p=line.split(/[,\t;]/).map(x=>x.trim());
      return {id:i+1, upc:p[0]||'', lot:p[1]||'', qty:Number(p[2]||0)||0, location:p[3]||'', expiry:p[4]||'', name:p[5]||''};
    }).filter(r=>r.upc);
  }
  function parseNotice(text){
    const t=String(text||'');
    const upcs=[...new Set((t.match(/\b\d{8,14}\b/g)||[]))];
    const lots=[...new Set((t.match(/\b(?:lot|batch)\s*(?:no\.?|number|#)?\s*[:#]?\s*([A-Z0-9][A-Z0-9-]{2,})/gi)||[])
      .map(m=>m.replace(/^(?:lot|batch)\s*(?:no\.?|number|#)?\s*[:#]?\s*/i,'')))];
    return {upcs, lots, raw:t};
  }
  function matchRecall(inventory, notice){
    const upcSet=new Set(notice.upcs.map(norm)), lotSet=new Set(notice.lots.map(norm));
    return inventory.map(r=>{
      const upcHit=upcSet.has(norm(r.upc));
      const lotHit=lotSet.size===0 ? upcHit : lotSet.has(norm(r.lot));
      const status = upcHit && lotHit ? 'PULL' : upcHit ? 'CHECK-LOT' : 'CLEAR';
      return {...r, status};
    });
  }
  function registerLockCsv(rows){
    const head='upc,lot,qty,location,expiry,action\n';
    return head+rows.filter(r=>r.status!=='CLEAR')
      .map(r=>[r.upc,r.lot,r.qty,'"'+String(r.location).replace(/"/g,'""')+'"',r.expiry,r.status].join(',')).join('\n');
  }
  function creditPacket(store, rows, noticeText, dateStr){
    const pull=rows.filter(r=>r.status==='PULL'), check=rows.filter(r=>r.status==='CHECK-LOT');
    const units=pull.reduce((a,r)=>a+r.qty,0);
    let s='PULLPROOF VENDOR CREDIT PACKET\nStore: '+store+'\nDate: '+dateStr+'\nUnits pulled: '+units+'\n\nPULLED (quarantine, do not restock):\n';
    s+=pull.map(r=>'- '+r.name+' UPC '+r.upc+' Lot '+r.lot+' Qty '+r.qty+' From '+r.location+' Expiry '+r.expiry).join('\n')||'- none';
    s+='\n\nCHECK LOT BEFORE SELLING:\n'+(check.map(r=>'- UPC '+r.upc+' Lot '+r.lot+' Qty '+r.qty+' '+r.location).join('\n')||'- none');
    s+='\n\nRECALL NOTICE AS RECEIVED:\n'+noticeText+'\n\nAttestation: pulled units were quarantined and register-locked on the date above. Photos of each lot code attached separately.\nSignature: ______________________\n';
    return s;
  }
  function customerSign(store, rows){
    const pull=rows.filter(r=>r.status==='PULL');
    return 'PRODUCT RECALL NOTICE — '+store+'\n\nWe have removed the following from sale:\n'+
      (pull.map(r=>'- '+(r.name||('UPC '+r.upc))+' (lot '+r.lot+')').join('\n')||'- see staff')+
      '\n\nIf you bought this item here, please return it for a full refund. Do not consume/use it. Thank you for helping us keep everyone safe.';
  }
  const api={norm,parseInventory,parseNotice,matchRecall,registerLockCsv,creditPacket,customerSign};
  if(typeof module!=='undefined'&&module.exports) module.exports=api;
  root.PullProof=api;
})(typeof window!=='undefined'?window:globalThis);
