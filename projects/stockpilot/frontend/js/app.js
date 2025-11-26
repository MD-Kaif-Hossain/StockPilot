 const MOCK_STOCKS = [
      {symbol:'AAPL',name:'Apple Inc.',price:173.12,chg:+1.24},
      {symbol:'TSLA',name:'Tesla Inc.',price:306.55,chg:-2.11},
      {symbol:'MSFT',name:'Microsoft Corp.',price:337.80,chg:+0.56},
      {symbol:'AMZN',name:'Amazon.com',price:148.33,chg:-0.72},
      {symbol:'GOOGL',name:'Alphabet Inc.',price:135.20,chg:+0.92}
    ];

    // Simple in-memory portfolio
    let wallet = {cash:100000};
    let positions = {}; // symbol -> {qty, avgPrice}

    // Chart.js setup
    const ctx = document.getElementById('priceChart').getContext('2d');
    const priceChart = new Chart(ctx, {
      type: 'line',
      data: {labels: [], datasets:[{label:'Price',data:[],tension:0.2,fill:false,pointRadius:0}]},
      options: {plugins:{legend:{display:false}},scales:{x:{display:true},y:{display:true}}}
    });

    function renderStocks(list){const el=document.getElementById('stocks-list');el.innerHTML='';list.forEach(s=>{const row=document.createElement('div');row.className='stock-row';row.innerHTML=`<div><div class='symbol'>${s.symbol}</div><div class='small'>${s.name}</div></div><div style="text-align:right"><div class='price'>$${s.price.toFixed(2)}</div><div class='chg ${s.chg>=0?'positive':'negative'}'>${s.chg>=0?'+':''}${s.chg.toFixed(2)}%</div><div style='margin-top:6px'><button class='btn-buy' data-sym='${s.symbol}'>Buy</button></div></div>`;el.appendChild(row)});
      // attach buy handlers
      document.querySelectorAll('.btn-buy').forEach(b=>b.addEventListener('click', ()=>openOrderModal(b.dataset.sym)));
    }

    function openOrderModal(symbol){const stock = MOCK_STOCKS.find(s=>s.symbol===symbol);const root=document.getElementById('modal-root');root.style.display='block';root.innerHTML=`<div class='modal-backdrop' id='mb'><div class='modal'><h3>New Order — ${symbol}</h3><div class='field'><label>Side</label><select id='m-side'><option value='buy'>Buy</option><option value='sell'>Sell</option></select></div><div class='field'><label>Quantity</label><input id='m-qty' type='number' min='1' value='1' /></div><div class='field'><label>Order Type</label><select id='m-type'><option value='market'>Market</option><option value='limit'>Limit</option></select></div><div class='field'><label>Limit Price (optional)</label><input id='m-price' type='number' step='0.01' placeholder='0.00' /></div><div style='display:flex;gap:8px;justify-content:flex-end;margin-top:10px'><button id='m-cancel' class='secondary'>Cancel</button><button id='m-send' class='btn-buy'>Place Order</button></div></div></div>`;
      document.getElementById('m-cancel').addEventListener('click', ()=>{root.style.display='none';root.innerHTML=''});
      document.getElementById('m-send').addEventListener('click', ()=>{
        const side=document.getElementById('m-side').value;const qty=Number(document.getElementById('m-qty').value);const type=document.getElementById('m-type').value;const lprice=Number(document.getElementById('m-price').value)||null;
        placeOrder({symbol,side,qty,type,limitPrice:lprice});root.style.display='none';root.innerHTML='';
      });
    }

    function placeOrder(order){
      // For now, execute immediately at mock price
      const stock = MOCK_STOCKS.find(s=>s.symbol===order.symbol);
      const execPrice = order.type==='market' ? stock.price : (order.limitPrice || stock.price);
      if(order.side==='buy'){
        const cost = execPrice * order.qty;
        if(cost > wallet.cash){alert('Insufficient cash');return}
        wallet.cash -= cost;
        if(!positions[order.symbol]) positions[order.symbol] = {qty:0, avgPrice:0};
        const pos = positions[order.symbol];
        const newQty = pos.qty + order.qty;
        pos.avgPrice = ((pos.avgPrice*pos.qty) + execPrice*order.qty)/newQty;
        pos.qty = newQty;
        addNotification(`Bought ${order.qty} ${order.symbol} @ $${execPrice.toFixed(2)}`);
      } else {
        // sell
        const pos = positions[order.symbol];
        if(!pos || pos.qty < order.qty){alert('Not enough shares to sell');return}
        pos.qty -= order.qty; wallet.cash += execPrice*order.qty; addNotification(`Sold ${order.qty} ${order.symbol} @ $${execPrice.toFixed(2)}`);
      }
      updateUI();
    }

    function addNotification(text){const n = document.createElement('div');n.className='small';n.textContent = text;const learning = document.getElementById('learning');learning.prepend(n);setTimeout(()=>n.remove(),8000)}

    function updateUI(){document.getElementById('wallet-amount')?.textContent = `$${wallet.cash.toFixed(2)}`;document.getElementById('header-balance').textContent = `$${wallet.cash.toFixed(2)}`;document.getElementById('buying-power')?.textContent = `$${wallet.cash.toFixed(2)}`;
      // positions
      const pl = document.getElementById('pos-list');pl.innerHTML='';Object.keys(positions).forEach(sym=>{const p=positions[sym];if(p.qty<=0) return;const row=document.createElement('div');row.className='pos-row';row.innerHTML=`<div><strong>${sym}</strong><div class='small'>Qty: ${p.qty}</div></div><div style='text-align:right'><div class='small'>Avg: $${p.avgPrice.toFixed(2)}</div><div style='margin-top:6px'><button class='secondary' data-sym='${sym}'>Sell</button></div></div>`;pl.appendChild(row)});
      document.querySelectorAll('.pos-row .secondary').forEach(b=>b.addEventListener('click', ()=>openOrderModal(b.dataset.sym)));
      renderStocks(MOCK_STOCKS);
    }

    // Simple chart data generator
    function feedChart(symbol){const label = new Date().toLocaleTimeString();const stock = MOCK_STOCKS.find(s=>s.symbol===symbol);
      priceChart.data.labels.push(label);priceChart.data.datasets[0].data.push(stock.price + (Math.random()-0.5)*2);
      if(priceChart.data.labels.length>60){priceChart.data.labels.shift();priceChart.data.datasets[0].data.shift()}
      priceChart.update();document.getElementById('last-price').textContent = `$${stock.price.toFixed(2)}`;document.getElementById('last-chg').textContent = `${stock.chg>=0?'+':''}${stock.chg.toFixed(2)}%`;
    }

    // Mock realtime ticker that slightly moves prices
    function tick(){MOCK_STOCKS.forEach(s=>{const mv = (Math.random()-0.5)*1.2; s.price = Math.max(0.5, s.price + mv); s.chg = ((s.price - (s.prev || s.price))/ (s.prev || s.price))*100; s.prev = s.price;}); feedChart(document.getElementById('chart-symbol').textContent || 'AAPL'); updateUI();}

    // Event wiring
    document.getElementById('refresh').addEventListener('click', ()=>updateUI());
    document.getElementById('open-order').addEventListener('click', ()=>openOrderModal('AAPL'));
    document.getElementById('search').addEventListener('keydown', (e)=>{if(e.key==='Enter'){const q = e.target.value.trim().toUpperCase(); if(!q) return; const found = MOCK_STOCKS.find(s=>s.symbol===q); if(found){document.getElementById('chart-symbol').textContent = found.symbol; document.getElementById('chart-sub').textContent = found.name} else alert('Symbol not in demo list')}});
    document.querySelectorAll('.tf-btn').forEach(b=>b.addEventListener('click',(e)=>{document.querySelectorAll('.tf-btn').forEach(x=>x.classList.remove('active')); e.target.classList.add('active')}));
    document.getElementById('tutorial').addEventListener('click', ()=>{document.getElementById('learning').innerHTML = `<ol><li>Market orders execute immediately.</li><li>Limit orders execute when price reaches target.</li><li>Backtesting replays historical ticks to evaluate strategies.</li></ol>`});

    // init
    renderStocks(MOCK_STOCKS);updateUI();setInterval(tick,2000); // 2s ticks

    // Note: Replace MOCK_STOCKS and client functions with real API calls to the Spring Boot backend when ready.
    // Example: fetch('/api/stocks').then(r=>r.json()).then(data=>renderStocks(data))