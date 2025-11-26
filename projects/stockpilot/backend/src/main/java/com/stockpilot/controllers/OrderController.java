package com.stockpilot.controllers;

import org.springframework.web.bind.annotation.*;
import com.stockpilot.services.ExecutionService;
import java.util.Map;

@RestController
@RequestMapping("/api/orders")
public class OrderController {
  private final ExecutionService exec;

  public OrderController(ExecutionService exec) {
    this.exec = exec;
  }

  @PostMapping
  public Object place(@RequestBody Map<String, Object> body) {
    // In this simple MVP, use userId=1
    Long userId = 1L;
    String symbol = body.get("symbol").toString().toUpperCase();
    String side = body.get("side").toString().toUpperCase();
    Integer qty = Integer.parseInt(body.get("qty").toString());

    // simple mock price -- in future replace with MarketService lookup
    double price = 100.0;
    return exec.executeMarketOrder(userId, symbol, side, qty, price);
  }
}
