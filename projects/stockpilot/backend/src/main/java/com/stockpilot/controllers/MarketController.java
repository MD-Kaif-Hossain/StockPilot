package com.stockpilot.controllers;

import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/stocks")
public class MarketController {

  @GetMapping
  public List<Map<String, Object>> list() {
    return List.of(
      Map.of("symbol", "AAPL", "name", "Apple Inc.", "price", 173.12),
      Map.of("symbol", "TSLA", "name", "Tesla Inc.", "price", 306.55),
      Map.of("symbol", "MSFT", "name", "Microsoft Corp.", "price", 337.80)
    );
  }

  @GetMapping("/{symbol}")
  public Map<String, Object> get(@PathVariable String symbol) {
    return list().stream()
                 .filter(m -> m.get("symbol").toString().equalsIgnoreCase(symbol))
                 .findFirst()
                 .orElse(Map.of("symbol", symbol.toUpperCase(), "name", "Unknown", "price", 0.0));
  }
}
