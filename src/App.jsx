import { useState } from 'react'
import './App.css'
import { PowerBIEmbed } from 'powerbi-client-react';
import { models } from 'powerbi-client';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <h2>Fabric Power BI Embedded in React App</h2>
        <PowerBIEmbed
          embedConfig={{
            type: 'report',   // Supported types: report, dashboard, tile, visual, qna, paginated report and create
            id: 'a276c1b8-1156-4e33-b447-5470f7441d95',
            embedUrl: 'https://app.powerbi.com/reportEmbed?reportId=a276c1b8-1156-4e33-b447-5470f7441d95&groupId=8e45fe41-16f9-42e4-be4a-eb99f501edaf&w=2&config=eyJjbHVzdGVyVXJsIjoiaHR0cHM6Ly9XQUJJLUlORElBLUNFTlRSQUwtQS1QUklNQVJZLXJlZGlyZWN0LmFuYWx5c2lzLndpbmRvd3MubmV0IiwiZW1iZWRGZWF0dXJlcyI6eyJ1c2FnZU1ldHJpY3NWTmV4dCI6dHJ1ZX19',
            accessToken: 'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsIng1dCI6InJ0c0ZULWItN0x1WTdEVlllU05LY0lKN1ZuYyIsImtpZCI6InJ0c0ZULWItN0x1WTdEVlllU05LY0lKN1ZuYyJ9.eyJhdWQiOiJodHRwczovL2FuYWx5c2lzLndpbmRvd3MubmV0L3Bvd2VyYmkvYXBpIiwiaXNzIjoiaHR0cHM6Ly9zdHMud2luZG93cy5uZXQvNzU2ZThhNmQtYWJlYy00NzBhLWE1ZWEtYTdlMThmNmIxODZkLyIsImlhdCI6MTc2NzA5MDA5MiwibmJmIjoxNzY3MDkwMDkyLCJleHAiOjE3NjcwOTU0NjUsImFjY3QiOjAsImFjciI6IjEiLCJhaW8iOiJBWFFBaS84YUFBQUFHWGVSaHErbHVpRFpQSVJMQjF1eW5mK3NiNm0zd0RqZFE1SE42cVlxbGd6cjNOODJ0dS96aGtnTzJNaXh1Ump4M05iVnp6S1Y0bXduemo4Mm1Ea1Z2bDVBQXcxVFVoTmQrQ0Vsd0R5R0xNVmZwbGFHM1NaeVNsUEdBTUFQMzRmcFFqMkw2K3lhZjl3S2F6dlAvbFZNbnc9PSIsImFtciI6WyJwd2QiLCJtZmEiXSwiYXBwaWQiOiI4NzFjMDEwZi01ZTYxLTRmYjEtODNhYy05ODYxMGE3ZTkxMTAiLCJhcHBpZGFjciI6IjAiLCJpZHR5cCI6InVzZXIiLCJpcGFkZHIiOiI0OS4yMDcuNjEuNDgiLCJuYW1lIjoiZmFicmljZGV2Iiwib2lkIjoiNDRmZmZjNmYtZjQ3OC00ZDM0LTg4NDQtYjNlMWM1M2JhYTY5IiwicHVpZCI6IjEwMDMyMDA1NkMwN0RCNjkiLCJyaCI6IjEuQWI0QWJZcHVkZXlyQ2tlbDZxZmhqMnNZYlFrQUFBQUFBQUFBd0FBQUFBQUFBQUMtQUVxLUFBLiIsInNjcCI6InVzZXJfaW1wZXJzb25hdGlvbiIsInNpZCI6IjAwYmJiNmM5LWUyNGQtYzFlMS1mM2RmLTgwMTcyZDI2NWYwYSIsInN1YiI6Il95SVVIYnRVM1VPMmZDS1gxdDEyZ3VHNlFrZVlFbnN6dzJfM2dudUhNa3MiLCJ0aWQiOiI3NTZlOGE2ZC1hYmVjLTQ3MGEtYTVlYS1hN2UxOGY2YjE4NmQiLCJ1bmlxdWVfbmFtZSI6ImZhYnJpY2RldkBwYXZhbnBhbWFydGhpMDdvdXRsb29rLm9ubWljcm9zb2Z0LmNvbSIsInVwbiI6ImZhYnJpY2RldkBwYXZhbnBhbWFydGhpMDdvdXRsb29rLm9ubWljcm9zb2Z0LmNvbSIsInV0aSI6Inpnbno3V1FSSUVHWU5lcXVaRnhaQVEiLCJ2ZXIiOiIxLjAiLCJ3aWRzIjpbImI3OWZiZjRkLTNlZjktNDY4OS04MTQzLTc2YjE5NGU4NTUwOSJdLCJ4bXNfYWN0X2ZjdCI6IjMgNSIsInhtc19mdGQiOiIxZEk3VTd2Q2tWOHVOLVNnYm5FajFvMlVMaThjTW9SNlNzcmhSbl9YaF9RQmEyOXlaV0ZqWlc1MGNtRnNMV1J6YlhNIiwieG1zX2lkcmVsIjoiMTIgMSIsInhtc19zdWJfZmN0IjoiNCAzIn0.E-doE4HWJGIomt40ekifdr7Zg40hVB-PlWjpYzc2NdouIQSI6DAhwjtaYpx7n9k9PdkZ2kb-G5pjnkF6tOLPCVnYeDiHnv_J1XQZ8778ZE8Pxcyrp9h6xMRyNloRy3b8KqWlPE41ieo7hTTTHkCqCehSLsXQRWlxo8nUXFteb7CFB-VQZpp5NwXvc7olnxZXNwrDj074iZ-wUNoFWwH7UUYN9EcFqSTlBvRralM_x1T93M2kg6NKfFXKgQKBeBoLiRJV_R_GYVPCPtwLKXoRN0HLJ93kFUB4VggKAL6FiAxOYCQ1AtSpQADZffE3cLKXWw9wdNR19r7EbDYKiab05g',
            tokenType: models.TokenType.Aad, // Use models.TokenType.Aad for SaaS embed
            settings: {
              panes: {
                filters: {
                  expanded: false,
                  visible: true,
                }
              },
            }
          }}
          eventHandlers={
            new Map([
              ['loaded', function () { console.log('Report loaded'); }],
              ['rendered', function () { console.log('Report rendered'); }],
              ['error', function (event) { console.log(event.detail); }],
              ['visualClicked', () => console.log('visual clicked')],
              ['pageChanged', (event) => console.log(event)],
            ])
          }
          cssClassName={"embed-container"}
          getEmbeddedComponent={(embeddedReport) => {
            window.report = embeddedReport;
          }}
        />
      </div>
    </>
  )
}
export default App