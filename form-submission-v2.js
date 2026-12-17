/* Cloudflare-backed BQL form submission. The browser only confirms a committed receipt. */
(function () {
  "use strict";
  var endpoint = "https://bql-form-delivery.buffaloquicklube.workers.dev/submit";
  var sitekey = "0x4AAAAAAGzoBj4brcu_5ema";
  var forms = Array.from(document.querySelectorAll("form[data-bql-kind]"));
  if (!forms.length) return;
  var setups = [];
  forms.forEach(function (form) {
    var kind = form.dataset.bqlKind;
    var button = form.querySelector('button[type="submit"]');
    var status = form.querySelector("[data-submit-status]");
    var slot = form.querySelector("[data-bql-turnstile]");
    var preferredDate = form.querySelector("#preferred_date");
    var dateError = form.querySelector("#preferred-date-error");
    var originalLabel = button.textContent;
    var submitting = false, widget = null, token = "", ref = null, fingerprint = "";
    function message(text) { status.hidden = false; status.textContent = text; }
    function enable() { if(!submitting) button.disabled = false; }
    function reset() {
      submitting = false; button.textContent = originalLabel; enable();
      form.removeAttribute("aria-busy");
    }
    function resetWidget() {
      token = "";
      if (widget !== null && window.turnstile) {
        try {window.turnstile.reset(widget);} catch (_) {}
      }
    }
    function clearDateError() {
      if (preferredDate && preferredDate.value && dateError) {
        preferredDate.removeAttribute("aria-invalid"); dateError.hidden = true;
      }
    }
    form.addEventListener("click",clearDateError);
    form.addEventListener("change",clearDateError);
    window.addEventListener("pageshow",function(e){ if(e.persisted){reset();resetWidget();} });
    setups.push(function(){
      if(widget!==null) return;
      try {
        widget=window.turnstile.render(slot,{
          sitekey:sitekey,action:kind,appearance:"interaction-only",
          callback:function(value){token=value;if(!submitting){button.disabled=false;status.hidden=true;}},
          "expired-callback":function(){resetWidget();},
          "error-callback":function(){token="";if(!submitting)message("Security check could not load. Please retry or call 763-682-6960.");},
          "timeout-callback":function(){resetWidget();},
          theme:"auto"
        });
      } catch (_) {message("Security check could not load. Please refresh the page or call 763-682-6960.");}
    });
    form.addEventListener("submit",async function(event){
      event.preventDefault();
      if(submitting)return;
      if(preferredDate&&!preferredDate.value.trim()){
        if(dateError)dateError.hidden=false;
        preferredDate.setAttribute("aria-invalid","true");preferredDate.focus();return;
      }
      if(!form.reportValidity())return;
      if(!token){message("Please wait for the security check, then select Send again.");return;}
      var formData=new FormData(form);
      var fields={};
      formData.forEach(function(v,k){if(!k.startsWith("_")&&k!=="cf-turnstile-response"&&typeof v==="string")fields[k]=v;});
      var content=JSON.stringify(fields);
      if(!ref || fingerprint!==content){ref=crypto.randomUUID();fingerprint=content;}
      submitting=true;button.disabled=true;button.textContent="Sending…";form.setAttribute("aria-busy","true");message("Submitting securely. Please wait for confirmation.");
      var abort=new AbortController(), timeout=setTimeout(function(){abort.abort();},20000);
      try{
        var response=await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:ref,kind:kind,fields:fields,token:token,honey:String(formData.get("_honey")||"")}),signal:abort.signal,cache:"no-store",credentials:"omit"});
        var answer=await response.json();
        if(!response.ok||answer.ok!==true||answer.id!==ref){message(answer.error||"We could not confirm receipt. You may retry without losing your entries.");resetWidget();reset();return;}
        button.textContent="Received";message("Submission received. Redirecting…");
        // Reference contains no personal details, and confirms acceptance, not appointment or email delivery.
        window.location.assign("/thanks.html?ref="+encodeURIComponent(ref));
      } catch(_){
        message("We could not confirm receipt yet. Your entries are still here. Please retry; the same reference prevents duplicate submissions.");
        resetWidget();reset();
      } finally {clearTimeout(timeout);}
    });
    enable();
  });
  var script=document.createElement("script");
  script.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";script.async=true;
  script.onload=function(){setups.forEach(function(fn){fn();});};
  script.onerror=function(){forms.forEach(function(form){var status=form.querySelector("[data-submit-status]");status.hidden=false;status.textContent="Security check could not load. Please refresh the page or call 763-682-6960.";});};
  document.head.appendChild(script);
}());
