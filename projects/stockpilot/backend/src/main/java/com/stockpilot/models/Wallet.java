package com.stockpilot.models;

import jakarta.persistence.*;

@Entity
@Table(name = "wallets")
public class Wallet {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;
  private Long userId;
  private Double cash = 100000.0;

  public Long getId(){ return id; }
  public Long getUserId(){ return userId; }
  public void setUserId(Long userId){ this.userId = userId; }
  public Double getCash(){ return cash; }
  public void setCash(Double cash){ this.cash = cash; }
}
