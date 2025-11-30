import { Card, Form, Select, Switch, Slider, Button } from 'antd'
import { useNavigate } from 'react-router-dom'
import { ArrowLeftOutlined } from '@ant-design/icons'

const Settings = () => {
  const navigate = useNavigate()

  return (
    <div className="pb-20">
      <div className="mb-6 flex items-center gap-4">
        <Button
          type="text"
          icon={<ArrowLeftOutlined />}
          onClick={() => navigate(-1)}
        />
        <h1 className="text-3xl font-bold">⚙️ 设置</h1>
      </div>

      <div className="space-y-6">
        <Card title="学习设置" className="shadow-medium rounded-xl">
          <Form layout="vertical">
            <Form.Item label="学习语言">
              <Select defaultValue="en" size="large">
                <Select.Option value="en">English (英语)</Select.Option>
                <Select.Option value="ja">Japanese (日语)</Select.Option>
                <Select.Option value="fr">French (法语)</Select.Option>
                <Select.Option value="de">German (德语)</Select.Option>
                <Select.Option value="ko">Korean (韩语)</Select.Option>
                <Select.Option value="es">Spanish (西班牙语)</Select.Option>
              </Select>
            </Form.Item>

            <Form.Item label="母语">
              <Select defaultValue="zh" size="large">
                <Select.Option value="zh">中文</Select.Option>
                <Select.Option value="en">English</Select.Option>
              </Select>
            </Form.Item>

            <Form.Item label="发音偏好">
              <Select defaultValue="us" size="large">
                <Select.Option value="us">美式发音</Select.Option>
                <Select.Option value="uk">英式发音</Select.Option>
              </Select>
            </Form.Item>

            <Form.Item label="每日学习目标">
              <Slider
                defaultValue={20}
                min={5}
                max={100}
                step={5}
                marks={{ 5: '5', 20: '20', 50: '50', 100: '100' }}
              />
            </Form.Item>
          </Form>
        </Card>

        <Card title="外观设置" className="shadow-medium rounded-xl">
          <Form layout="vertical">
            <Form.Item label="主题模式">
              <Select defaultValue="light" size="large">
                <Select.Option value="light">浅色</Select.Option>
                <Select.Option value="dark">深色</Select.Option>
                <Select.Option value="auto">自动</Select.Option>
              </Select>
            </Form.Item>

            <Form.Item label="字体大小">
              <Slider
                defaultValue={16}
                min={12}
                max={20}
                marks={{ 12: '小', 16: '中', 20: '大' }}
              />
            </Form.Item>
          </Form>
        </Card>

        <Card title="通知设置" className="shadow-medium rounded-xl">
          <Form layout="vertical">
            <Form.Item label="学习提醒">
              <Switch defaultChecked />
            </Form.Item>
          </Form>
        </Card>
      </div>
    </div>
  )
}

export default Settings
