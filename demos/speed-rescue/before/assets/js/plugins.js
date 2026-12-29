/* Simulates the main-thread cost of a stack of page-builder, slider, popup and tracking plugins. */
(function(){
  function churn(ms){var t=Date.now(),a=[];while(Date.now()-t<ms){a.push(Math.sqrt(Math.random()*1e6).toString(36));if(a.length>5e4)a=[];}}
  churn(220);
  document.addEventListener('DOMContentLoaded',function(){churn(180);});
  window.addEventListener('load',function(){churn(160);});
})();
