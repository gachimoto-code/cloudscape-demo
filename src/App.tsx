import { useMemo, useState } from "react";
import {
  Alert,
  AppLayout,
  Badge,
  BarChart,
  Box,
  Button,
  Cards,
  Container,
  ContentLayout,
  Flashbar,
  Form,
  FormField,
  Header,
  Input,
  Pagination,
  Select,
  SideNavigation,
  SpaceBetween,
  StatusIndicator,
  Table,
  TextFilter,
} from "@cloudscape-design/components";
import type { FlashbarProps, SelectProps } from "@cloudscape-design/components";
import { services, weeklyTraffic } from "./data";
import type { ServiceItem } from "./data";

type Page = "dashboard" | "services" | "create";

const statusMap: Record<ServiceItem["status"], "success" | "stopped" | "in-progress"> = {
  "稼働中": "success",
  "停止中": "stopped",
  "デプロイ中": "in-progress",
};

function Dashboard({ onNavigate }: { onNavigate: (p: Page) => void }) {
  const running = services.filter((s) => s.status === "稼働中").length;
  const totalRequests = services.reduce((a, s) => a + s.requests, 0);
  return (
    <SpaceBetween size="l">
      <Cards
        cardDefinition={{
          header: (item) => item.title,
          sections: [
            { id: "value", content: (item) => <Box variant="awsui-value-large">{item.value}</Box> },
            { id: "desc", content: (item) => item.desc },
          ],
        }}
        items={[
          { title: "稼働中サービス", value: String(running), desc: `全 ${services.length} 件中` },
          { title: "本日のリクエスト", value: totalRequests.toLocaleString(), desc: "全サービス合計" },
          { title: "エラー率 (24h)", value: "0.4%", desc: "しきい値 10% 未満で正常" },
        ]}
        cardsPerRow={[{ cards: 3 }]}
      />
      <Container header={<Header variant="h2">週間トラフィック</Header>}>
        <BarChart
          series={[{ title: "リクエスト数", type: "bar", data: weeklyTraffic }]}
          xDomain={weeklyTraffic.map((d) => d.x)}
          xScaleType="categorical"
          xTitle="日付"
          yTitle="リクエスト"
          height={260}
          hideFilter
          hideLegend
          xTickFormatter={(d: Date) => `${d.getMonth() + 1}/${d.getDate()}`}
          ariaLabel="週間トラフィックの棒グラフ"
        />
      </Container>
      <Alert type="info" header="これはデモです">
        Cloudscape Design System のコンポーネントだけで組んだ管理画面サンプルです。左のナビゲーションから
        「サービス一覧」と「新規作成フォーム」も試せます。
        <Box>
          <Button variant="inline-link" onClick={() => onNavigate("services")}>
            サービス一覧を見る
          </Button>
        </Box>
      </Alert>
    </SpaceBetween>
  );
}

function ServicesTable() {
  const [filter, setFilter] = useState("");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<ServiceItem[]>([]);
  const pageSize = 5;
  const filtered = useMemo(
    () =>
      services.filter(
        (s) =>
          s.name.includes(filter) || s.type.includes(filter) || s.region.includes(filter),
      ),
    [filter],
  );
  const pageItems = filtered.slice((page - 1) * pageSize, page * pageSize);
  return (
    <Table
      items={pageItems}
      selectionType="multi"
      selectedItems={selected}
      onSelectionChange={({ detail }) => setSelected(detail.selectedItems)}
      columnDefinitions={[
        { id: "name", header: "サービス名", cell: (i) => i.name, isRowHeader: true },
        { id: "type", header: "種別", cell: (i) => i.type },
        {
          id: "status",
          header: "ステータス",
          cell: (i) => <StatusIndicator type={statusMap[i.status]}>{i.status}</StatusIndicator>,
        },
        { id: "region", header: "リージョン", cell: (i) => i.region },
        { id: "requests", header: "リクエスト/日", cell: (i) => i.requests.toLocaleString() },
        { id: "updated", header: "最終更新", cell: (i) => i.updated },
      ]}
      filter={
        <TextFilter
          filteringText={filter}
          filteringPlaceholder="サービスを検索"
          filteringAriaLabel="サービス検索"
          countText={`${filtered.length} 件`}
          onChange={({ detail }) => {
            setFilter(detail.filteringText);
            setPage(1);
          }}
        />
      }
      pagination={
        <Pagination
          currentPageIndex={page}
          pagesCount={Math.max(1, Math.ceil(filtered.length / pageSize))}
          onChange={({ detail }) => setPage(detail.currentPageIndex)}
        />
      }
      header={
        <Header
          counter={`(${filtered.length})`}
          actions={
            <Button variant="primary" disabled={selected.length === 0}>
              選択中 {selected.length} 件を再デプロイ
            </Button>
          }
        >
          サービス一覧
        </Header>
      }
      empty={<Box textAlign="center">条件に合うサービスがありません</Box>}
    />
  );
}

function CreateForm({ onCreated }: { onCreated: (name: string) => void }) {
  const [name, setName] = useState("");
  const [type, setType] = useState<SelectProps.Option | null>(null);
  const [region, setRegion] = useState<SelectProps.Option | null>({
    label: "東京 (asia-northeast1)",
    value: "asia-northeast1",
  });
  const [nameError, setNameError] = useState("");
  const submit = () => {
    if (!/^[a-z0-9-]+$/.test(name)) {
      setNameError("半角英小文字・数字・ハイフンのみ使えます");
      return;
    }
    if (!type) return;
    onCreated(name);
  };
  return (
    <Form
      actions={
        <SpaceBetween direction="horizontal" size="xs">
          <Button variant="link">キャンセル</Button>
          <Button variant="primary" onClick={submit} disabled={!type}>
            作成
          </Button>
        </SpaceBetween>
      }
    >
      <Container>
        <SpaceBetween size="l">
          <FormField label="サービス名" errorText={nameError}>
            <Input
              value={name}
              placeholder="my-service"
              onChange={({ detail }) => {
                setName(detail.value);
                setNameError("");
              }}
            />
          </FormField>
          <FormField label="種別">
            <Select
              selectedOption={type}
              placeholder="種別を選択"
              options={[
                { label: "Cloud Run", value: "cloud-run" },
                { label: "Cloudflare Workers", value: "workers" },
                { label: "Cloud Functions", value: "functions" },
                { label: "Cloud Scheduler", value: "scheduler" },
              ]}
              onChange={({ detail }) => setType(detail.selectedOption)}
            />
          </FormField>
          <FormField label="リージョン">
            <Select
              selectedOption={region}
              options={[
                { label: "東京 (asia-northeast1)", value: "asia-northeast1" },
                { label: "グローバル", value: "global" },
              ]}
              onChange={({ detail }) => setRegion(detail.selectedOption)}
            />
          </FormField>
        </SpaceBetween>
      </Container>
    </Form>
  );
}

export default function App() {
  const [page, setPage] = useState<Page>("dashboard");
  const [navOpen, setNavOpen] = useState(true);
  const [flash, setFlash] = useState<FlashbarProps.MessageDefinition[]>([]);
  const titles: Record<Page, string> = {
    dashboard: "ダッシュボード",
    services: "サービス一覧",
    create: "サービスを作成",
  };
  return (
    <AppLayout
      navigationOpen={navOpen}
      onNavigationChange={({ detail }) => setNavOpen(detail.open)}
      navigation={
        <SideNavigation
          header={{ href: "#", text: "Cloudscape デモコンソール" }}
          activeHref={page}
          onFollow={(event) => {
            if (!event.detail.external) {
              event.preventDefault();
              setPage(event.detail.href as Page);
            }
          }}
          items={[
            { type: "link", text: "ダッシュボード", href: "dashboard" },
            { type: "link", text: "サービス一覧", href: "services" },
            { type: "link", text: "サービスを作成", href: "create" },
            { type: "divider" },
            {
              type: "link",
              text: "Cloudscape 公式サイト",
              href: "https://cloudscape.design/",
              external: true,
            },
          ]}
        />
      }
      content={
        <ContentLayout
          header={
            <SpaceBetween size="m">
              <Flashbar items={flash} />
              <Header variant="h1" info={<Badge color="blue">Cloudscape Design System</Badge>}>
                {titles[page]}
              </Header>
            </SpaceBetween>
          }
        >
          {page === "dashboard" && <Dashboard onNavigate={setPage} />}
          {page === "services" && <ServicesTable />}
          {page === "create" && (
            <CreateForm
              onCreated={(name) => {
                setFlash([
                  {
                    type: "success",
                    content: `サービス「${name}」を作成しました（デモのため実際には保存されません）`,
                    dismissible: true,
                    onDismiss: () => setFlash([]),
                    id: "created",
                  },
                ]);
                setPage("dashboard");
              }}
            />
          )}
        </ContentLayout>
      }
      toolsHide
    />
  );
}
