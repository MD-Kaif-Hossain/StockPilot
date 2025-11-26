package com.stockpilot.services;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.stockpilot.models.Order;
import com.stockpilot.models.Wallet;
import com.stockpilot.repositories.OrderRepository;
import com.stockpilot.repositories.WalletRepository;

import java.util.Optional;

@Service
public class ExecutionService {
  private final OrderRepository orderRepo;
  private final WalletRepository walletRepo;

  public ExecutionService(OrderRepository or, WalletRepository wr){
    this.orderRepo = or;
    this.walletRepo = wr;
  }

  @Transactional
  public Order executeMarketOrder(Long userId, String symbol, String side, int qty, double execPrice){
    Order o = new Order();
    o.setUserId(userId);
    o.setSymbol(symbol);
    o.setSide(side);
    o.setType("MARKET");
    o.setQuantity(qty);
    o.setFilledQuantity(qty);
    o.setPrice(execPrice);
    o.setStatus("FILLED");
    orderRepo.save(o);

    Wallet w = walletRepo.findByUserId(userId).orElseGet(() -> {
      Wallet nw = new Wallet();
      nw.setUserId(userId);
      return nw;
    });

    if ("BUY".equalsIgnoreCase(side)) {
      w.setCash(w.getCash() - execPrice * qty);
    } else {
      w.setCash(w.getCash() + execPrice * qty);
    }
    walletRepo.save(w);
    return o;
  }
}
