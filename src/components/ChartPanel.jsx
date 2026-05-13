import { Card } from "react-bootstrap";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

const ChartPanel = ({ title, subtitle, data = [], type = "area", dataKeys = [] }) => (
  <Card className="dashboard-card border-0 h-100">
    <Card.Body>
      <div className="card-heading">
        <div>
          <h5>{title}</h5>
          {subtitle && <span>{subtitle}</span>}
        </div>
      </div>
      <div className="chart-box">
        <ResponsiveContainer width="100%" height="100%">
          {type === "bar" ? (
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} />
              <Tooltip />
              <Legend />
              {dataKeys.map((key, index) => (
                <Bar
                  key={key.name}
                  dataKey={key.name}
                  name={key.label}
                  fill={key.color || ["#0d6efd", "#20c997", "#6f42c1"][index]}
                  radius={[8, 8, 0, 0]}
                />
              ))}
            </BarChart>
          ) : (
            <AreaChart data={data}>
              <defs>
                <linearGradient id="appointments" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0d6efd" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#0d6efd" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} />
              <Tooltip />
              <Legend />
              {dataKeys.map((key, index) => (
                <Area
                  key={key.name}
                  type="monotone"
                  dataKey={key.name}
                  name={key.label}
                  stroke={key.color || ["#0d6efd", "#20c997", "#f59f00"][index]}
                  fill={index === 0 ? "url(#appointments)" : "transparent"}
                  strokeWidth={3}
                />
              ))}
            </AreaChart>
          )}
        </ResponsiveContainer>
      </div>
    </Card.Body>
  </Card>
);

export default ChartPanel;
