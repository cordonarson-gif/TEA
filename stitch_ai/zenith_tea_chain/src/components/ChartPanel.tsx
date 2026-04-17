import { useEffect, useRef } from 'react'
import { BarChart, LineChart } from 'echarts/charts'
import { GridComponent, LegendComponent, TooltipComponent } from 'echarts/components'
import {
  type EChartsCoreOption,
  graphic,
  init,
  use as registerEChartsComponents,
} from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'

registerEChartsComponents([
  BarChart,
  LineChart,
  GridComponent,
  LegendComponent,
  TooltipComponent,
  CanvasRenderer,
])

export function ChartPanel() {
  const chartRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!chartRef.current) {
      return
    }

    const chart = init(chartRef.current)
    const option: EChartsCoreOption = {
      animationDuration: 900,
      animationDurationUpdate: 500,
      grid: {
        left: 20,
        right: 20,
        top: 60,
        bottom: 28,
        containLabel: true,
      },
      legend: {
        top: 10,
        icon: 'roundRect',
        itemWidth: 14,
        textStyle: {
          color: '#536058',
          fontFamily: 'Inter, Noto Sans SC, sans-serif',
        },
      },
      tooltip: {
        trigger: 'axis',
        backgroundColor: 'rgba(255,255,255,0.95)',
        borderWidth: 0,
        textStyle: {
          color: '#1b1c1c',
          fontFamily: 'Inter, Noto Sans SC, sans-serif',
        },
      },
      xAxis: {
        type: 'category',
        data: ['采后 0h', '分拣', '冷藏入库', '中转', '干线运输', '到仓', '交付'],
        boundaryGap: false,
        axisLine: {
          lineStyle: {
            color: 'rgba(112, 122, 108, 0.18)',
          },
        },
        axisTick: {
          show: false,
        },
        axisLabel: {
          color: '#536058',
        },
      },
      yAxis: [
        {
          type: 'value',
          min: 80,
          max: 100,
          splitLine: {
            lineStyle: {
              color: 'rgba(112, 122, 108, 0.12)',
            },
          },
          axisLine: {
            show: false,
          },
          axisLabel: {
            color: '#536058',
            formatter: '{value}%',
          },
        },
        {
          type: 'value',
          min: 0,
          max: 10,
          splitLine: {
            show: false,
          },
          axisLine: {
            show: false,
          },
          axisLabel: {
            color: '#536058',
            formatter: '{value}',
          },
        },
      ],
      series: [
        {
          name: '鲜度指数',
          type: 'line',
          smooth: true,
          symbolSize: 8,
          data: [98, 97, 96, 95, 94, 92, 91],
          lineStyle: {
            width: 3,
            color: '#0d631b',
          },
          itemStyle: {
            color: '#0d631b',
          },
          areaStyle: {
            color: new graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: 'rgba(13, 99, 27, 0.28)' },
              { offset: 1, color: 'rgba(13, 99, 27, 0.03)' },
            ]),
          },
        },
        {
          name: '环境偏差事件',
          type: 'bar',
          yAxisIndex: 1,
          data: [1, 2, 1, 4, 3, 2, 1],
          barWidth: 14,
          itemStyle: {
            color: '#005faf',
            borderRadius: [8, 8, 0, 0],
          },
        },
      ],
    }

    chart.setOption(option)
    const handleResize = () => chart.resize()
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
      chart.dispose()
    }
  }, [])

  return <div ref={chartRef} className="chart-canvas" />
}
