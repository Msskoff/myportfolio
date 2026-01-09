import s from "./eChart.module.css"
import ReactECharts from "echarts-for-react";
import { useEffect, useRef } from "react";

function MyChart(){
    const chartRef = useRef(null);
    const option_1 = {
        title: {
            text: 'Nombre de client journalier'
        },
        tooltip: {},
        legend: {
            data: ["Clients"],
        },
        xAxis: {
            type: "category",
            data: ["Lun", "Mar", "Mer", "Jeu", "Vend", "Sam", "Dim"]
        },
        yAxis:{
            type: 'value'
        },
        series: [
            {
                name: "Clients",
                type: "bar",
                data: [19, 29, 30, 27, 50, 20, 19]
            }
        ]

    }


  const option_2 = {
    title: {
      text: 'Exemple ECharts'
    },
    tooltip: {},
    legend:{
        data: ["Valeurs"]
    },
    xAxis: {
      data: ['A', 'B', 'C', 'D', 'E', 'F', 'G']
    },
    yAxis: {
        type: 'value'
    },
    series: [{
      name: 'Valeurs',
      type: 'line',
      data: [10, 22, 20, 23, 19, 13, 23]
    }]
  };
  const option_3 = {
    title: {
      text: 'Exemple ECharts'
    },
    tooltip: {},
    legend:{
        data: ["Valeurs"]
    },
    xAxis: {
      data: ['A', 'B', 'C', 'D', 'E', 'F', 'G']
    },
    yAxis: {
        type: 'value'
    },
    series: [{
      name: 'Valeurs',
      type: 'pie',
      data: [10, 22, 20, 23, 19, 13, 23]
    }]
  };
  const option_4 = {
    title: {
      text: 'Exemple ECharts'
    },
    tooltip: {},
    legend:{
        data: ["Valeurs"]
    },
    xAxis: {
      data: ['A', 'B', 'C', 'D', 'E', 'F', 'G']
    },
    yAxis: {
        type: 'value'
    },
    series: [{
      name: 'Valeurs',
      type: 'bar',
      data: [10, 22, 20, 23, 19, 13, 23]
    }]
  };
  const option_5 = {
    title: {
      text: 'Exemple ECharts'
    },
    tooltip: {},
    legend:{
        data: ["Valeurs"]
    },
    xAxis: {
      data: ['A', 'B', 'C', 'D', 'E', 'F', 'G']
    },
    yAxis: {
        type: 'value'
    },
    series: [{
      name: 'Valeurs',
      type: 'bar',
      data: [10, 22, 20, 23, 19, 13, 23]
    }]
  };

  useEffect(()=>{
    const handleResize = ()=>{
        if(chartRef.current){
            chartRef.current.getEchartsInstance().resize();
        }
    };
    window.addEventListener('resize', handleResize)

    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <div className={s.dashboardGrid}>
        <div className={s.chartContainer}>
            <div className={s.barChart}>
                <ReactECharts 
                ref={chartRef}
                opts={{ renderer: "canvas" }}
                option={option_1} />

            </div>

        </div>
        <div className={s.chartContainer}>
            <div className={s.lineChart}>
                <ReactECharts 
                ref={chartRef}
                opts={{ renderer: "canvas" }}
                option={option_2} />

            </div>

        </div>
        <div className={s.chartContainer}>
            <div className={s.barChart}>
                <ReactECharts 
                ref={chartRef}
                opts={{ renderer: "canvas" }}
                option={option_3} />

            </div>

        </div>
        <div className={s.chartContainer}>
            <div className={s.barChart}>
                <ReactECharts 
                ref={chartRef}
                opts={{ renderer: "canvas" }}
                option={option_4} />

            </div>

        </div>
        <div className={s.chartContainer}>
            <div className={s.barChart}>
                <ReactECharts 
                ref={chartRef}
                opts={{ renderer: "canvas" }}
                option={option_5} />

            </div>

        </div>

      
      
    </div>
  );
}

export default MyChart;
