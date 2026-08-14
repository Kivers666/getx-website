"use client";

import { useMemo, useState } from "react";
import { sitePath } from "../site-path";

const dates = ["今天", "明天", "本周"] as const;
const periods = ["上午", "下午", "晚间", "全天"] as const;
const seatTypes = ["不限", "沉浸自习区", "观景自习区", "私密自习区"] as const;

const seats = [
  {
    id: "B12",
    name: "沉浸自习位 B12",
    type: "沉浸自习区",
    location: "安静区 · 靠墙",
    image: sitePath("/getx-space-focus.jpg"),
    features: ["独立电源", "桌面照明", "人体工学椅"],
    position: { left: "26%", top: "32%" },
  },
  {
    id: "V06",
    name: "观景自习位 V06",
    type: "观景自习区",
    location: "临窗区 · 自然采光",
    image: sitePath("/getx-space-window.jpg"),
    features: ["临窗桌面", "独立电源", "宽幅桌面"],
    position: { left: "68%", top: "27%" },
  },
  {
    id: "P03",
    name: "私密自习位 P03",
    type: "私密自习区",
    location: "静音区 · 帘体分隔",
    image: sitePath("/getx-space-private.jpg"),
    features: ["私密分隔", "桌面照明", "储物空间"],
    position: { left: "58%", top: "69%" },
  },
] as const;

export default function SeatReservation() {
  const [date, setDate] = useState<(typeof dates)[number]>("今天");
  const [period, setPeriod] = useState<(typeof periods)[number]>("晚间");
  const [seatType, setSeatType] = useState<(typeof seatTypes)[number]>("不限");
  const [selectedSeat, setSelectedSeat] = useState("B12");

  const visibleSeats = useMemo(
    () => seatType === "不限" ? seats : seats.filter((seat) => seat.type === seatType),
    [seatType],
  );
  const selected = seats.find((seat) => seat.id === selectedSeat) ?? seats[0];

  return (
    <div className="reservation-prototype">
      <div className="reservation-filters" aria-label="预约筛选">
        <div className="filter-row">
          <p>日期</p>
          <div>{dates.map((item) => <button className={date === item ? "is-selected" : ""} type="button" onClick={() => setDate(item)} key={item}>{item}</button>)}</div>
        </div>
        <div className="filter-row">
          <p>时段</p>
          <div>{periods.map((item) => <button className={period === item ? "is-selected" : ""} type="button" onClick={() => setPeriod(item)} key={item}>{item}</button>)}</div>
        </div>
        <div className="filter-row">
          <p>座位类型</p>
          <div>{seatTypes.map((item) => <button className={seatType === item ? "is-selected" : ""} type="button" onClick={() => setSeatType(item)} key={item}>{item}</button>)}</div>
        </div>
      </div>

      <div className="reservation-workspace">
        <div className="seat-results">
          <div className="seat-results-heading"><b>可预约座位</b><span>共 {visibleSeats.length} 个原型座位</span></div>
          {visibleSeats.map((seat) => (
            <article className={`seat-result-card ${selectedSeat === seat.id ? "is-selected" : ""}`} key={seat.id}>
              <img src={seat.image} alt={`${seat.type}实景`} />
              <div className="seat-result-copy">
                <span>{seat.type}</span>
                <h3>{seat.name}</h3>
                <p>{seat.location}</p>
                <ul>{seat.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
                <button type="button" onClick={() => setSelectedSeat(seat.id)}>{selectedSeat === seat.id ? "已选择" : "选择座位"}</button>
              </div>
            </article>
          ))}
        </div>

        <aside className="seat-map-panel">
          <div className="floor-plan" aria-label="门店座位平面示意图">
            <div className="floor-room floor-room-a">沉浸区</div>
            <div className="floor-room floor-room-b">观景区</div>
            <div className="floor-room floor-room-c">私密区</div>
            <div className="floor-corridor">通道</div>
            {seats.map((seat) => (
              <button
                className={`floor-seat ${selectedSeat === seat.id ? "is-selected" : ""}`}
                style={seat.position}
                type="button"
                aria-label={`选择${seat.name}`}
                onClick={() => setSelectedSeat(seat.id)}
                key={seat.id}
              >{seat.id}</button>
            ))}
          </div>
          <div className="selected-seat-card">
            <span>当前选择 · {date} {period}</span>
            <h3>{selected.name}</h3>
            <p>{selected.location}</p>
            <button type="button">确认预约（原型）<b>↗</b></button>
            <small>当前仅用于官网规划演示，不会提交真实订单。</small>
          </div>
        </aside>
      </div>
    </div>
  );
}
