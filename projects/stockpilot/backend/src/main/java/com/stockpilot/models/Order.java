package com.stockpilot.models;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "orders")
public class Order {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  private Long userId;
  private String symbol;
  private String side;   // BUY or SELL
  private String type;   // MARKET or LIMIT
  private Integer quantity;
  private Integer filledQuantity;
  private Double price;  // executed price
  private String status; // PENDING, FILLED, CANCELLED
  private LocalDateTime createdAt = LocalDateTime.now();

  // getters & setters
  public Long getId(){ return id; }
  public Long getUserId(){ return userId; }
  public void setUserId(Long userId){ this.userId = userId; }
  public String getSymbol(){ return symbol; }
  public void setSymbol(String symbol){ this.symbol = symbol; }
  public String getSide(){ return side; }
  public void setSide(String side){ this.side = side; }
  public String getType(){ return type; }
  public void setType(String type){ this.type = type; }
  public Integer getQuantity(){ return quantity; }
  public void setQuantity(Integer quantity){ this.quantity = quantity; }
  public Integer getFilledQuantity(){ return filledQuantity; }
  public void setFilledQuantity(Integer filledQuantity){ this.filledQuantity = filledQuantity; }
  public Double getPrice(){ return price; }
  public void setPrice(Double price){ this.price = price; }
  public String getStatus(){ return status; }
  public void setStatus(String status){ this.status = status; }
  public LocalDateTime getCreatedAt(){ return createdAt; }
  public void setCreatedAt(LocalDateTime createdAt){ this.createdAt = createdAt; }
}
