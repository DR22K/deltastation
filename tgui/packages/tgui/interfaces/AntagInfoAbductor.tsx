import { wrap } from 'es-toolkit/compat';
import { useState } from 'react';
import {
  Box,
  Button,
  DmIcon,
  ImageButton,
  Section,
  Stack,
  Tabs,
  TextArea,
} from 'tgui-core/components';
import { useBackend } from '../backend';
import { Window } from '../layouts';
import { createLogger } from '../logging';
import { type Objective, ObjectivePrintout } from './common/Objectives';

//this is a big file so for clarity's sake i'll put comments regarding what piece of code is where.
//AYY_SC = all stuff for the scientist
//AYY_AG = all stuff for the agent

var logger = createLogger();

type Info = {
  antag_name: string;
  objectives: Objective[];
  team_name: any;
  team_members: any[];
  sub_role: string;
};

export const AntagInfoAbductor = (props) => {
  const { data } = useBackend<Info>();
  const { team_name, sub_role, antag_name, objectives } = data;

  var defaultInfoTab = sub_role.toLowerCase() === 'agent' ? 1 : 0;

  var [currentMainTab, setCurrentMainTab] = useState(defaultInfoTab);

  const tabs = [
    {
      label: 'Abductor Scientist',
      icon: 'info',
      content: <AbductorScientistTab />,
    },
    {
      label: 'Abductor Agent',
      icon: 'info',
      content: <AbductorAgentTab />,
    },
  ];
  return (
    <Window width={750} height={700}>
      <Window.Content>
        <Stack vertical fill>
          <Stack.Item height="20%">
            <BasicInfoSection team_name={team_name} />
          </Stack.Item>

          <Stack.Item>
            <Tabs fluid>
              {tabs.map((tab, index) => (
                <Tabs.Tab
                  key={index}
                  icon={tab.icon}
                  selected={currentMainTab === index}
                  onClick={() => {
                    setCurrentMainTab(index);
                  }}
                >
                  {tab.label}
                </Tabs.Tab>
              ))}
            </Tabs>
          </Stack.Item>
          <Stack.Item grow>{tabs[currentMainTab].content}</Stack.Item>
        </Stack>
      </Window.Content>
    </Window>
  );
};

const BasicInfoSection = ({ team_name }) => {
  const { data } = useBackend<Info>();
  const { objectives, antag_name } = data;

  return (
    <Stack justify="space-evenly" height="100%" width="100%">
      <Stack.Item grow>
        <Section
          title={'You are the ' + antag_name + ' on ' + team_name}
          fill
          fontSize="14px"
        >
          <FlavorSection objectives={objectives} />
        </Section>
      </Stack.Item>
    </Stack>
  );
};

const FlavorSection = ({ objectives }) => {
  return (
    <Stack.Item>
      <Stack vertical textAlign="center" fontSize="14px">
        <Stack.Item>
          <Section fill scrollable={objectives.length > 2}>
            <Stack vertical>
              <Stack.Item>
                <ObjectivePrintout
                  titleMessage="It is in your nature to accomplish these goals:"
                  objectiveTextSize="16px"
                  objectives={objectives}
                />
              </Stack.Item>
            </Stack>
          </Section>
        </Stack.Item>
        <Stack.Divider />
        <Stack.Item>
          <i>Flavor text for Abductor a la heretic panel</i>
        </Stack.Item>
      </Stack>
    </Stack.Item>
  );
};

//AYY-SC - ALL SCIENTIST INFO BEYOND THIS POINT
const AbductorScientistTab = () => {
  return 'scientist info';
};

//AYY_AG - ALL AGENT INFO BEYOND THIS POINT
const AbductorAgentTab = () => {
  var [currentAgentTab, setCurrentAgentTab] = useState(0);

  const agentTabs = [
    {
      label: 'General info',
      icon: 'info',
      content: <AbductorAgentGeneralInfoTab />,
    },
    {
      label: 'Your default toolset',
      icon: 'wrench',
      content: <AbductorAgentDefaultToolTab />,
    },
    { label: 'test', icon: 'gun', content: null },
  ];

  return (
    <Stack height={'100%'} vertical={false}>
      <Stack.Item height={'100%'} width={'20%'}>
        <Tabs vertical={true} fluid>
          {agentTabs.map((tab, index) => (
            <Tabs.Tab
              key={index}
              icon={tab.icon}
              selected={currentAgentTab === index}
              onClick={() => {
                setCurrentAgentTab(index);
              }}
            >
              {tab.label}
            </Tabs.Tab>
          ))}
        </Tabs>
      </Stack.Item>
      <Stack.Item grow>{agentTabs[currentAgentTab].content}</Stack.Item>
    </Stack>
  );
};

const AbductorAgentGeneralInfoTab = () => {
  return (
    <Section width={'100%'} height={'100%'}>
      general info tab
    </Section>
  );
};

const AbductorAgentDefaultToolTab = () => {
  const abductorTools = [
    {
      tool_name: 'Adv. Baton',
      icon_name: 'icons/obj/antags/abductor.dmi',
      icon_state: 'wonderprod',
      content: <AdvancedBatonInfo />,
    },
    {
      tool_name: 'Silencer',
      icon_name: 'icons/obj/antags/abductor.dmi',
      icon_state: 'silencer',
      content: <SilencerInfo />,
    },
    {
      tool_name: 'Alien Pistol',
      icon_name: 'icons/obj/weapons/guns/energy.dmi',
      icon_state: 'alienpistol',
      content: <AlienPistolInfo />,
    },
    {
      tool_name: 'Agent Vest',
      icon_name: 'icons/obj/antags/abductor.dmi',
      icon_state: 'vest_stealth',
      content: <AgentVestInfo />,
    },
    {
      tool_name: 'Headgear',
      icon_name: 'icons/obj/clothing/head/helmet.dmi',
      icon_state: 'alienhelmet',
      content: <HeadgearInfo />,
    },
    {
      tool_name: 'Headset',
      icon_name: 'icons/obj/antags/abductor.dmi',
      icon_state: 'abductor_headset',
      content: <HeadsetInfo />,
    },
    {
      tool_name: 'Agent belt',
      icon_name: 'icons/obj/antags/abductor.dmi',
      icon_state: 'belt',
      content: <AgentBeltInfo />,
    },
  ];

  const [currentAgentToolInfo, setCurrentAgentToolInfo] = useState(0);

  return (
    <Stack height={'100%'} vertical={true}>
      <Stack.Item>
        <Section width={'100%'} height={'100%'}>
          This tab goes over the default tools you'll have access to as an
          Abductor Agent. Click the buttons to receive a detailed explanation.
          There are also additional tools you can buy at the console.
          <br />
          <br />
          <Button>Click here to view said tools.</Button>
        </Section>
      </Stack.Item>
      <Stack.Item>
        <Section width={'100%'} height={'100%'}>
          <Stack
            justify="center"
            align="center"
            backgroundColor="transparent"
            wrap="wrap"
          >
            {abductorTools.map((tool, i) => (
              <Stack.Item key={i}>
                <ImageButton
                  style={{ whiteSpace: 'pre-wrap', textOverflow: 'inherit' }}
                  imageSize={68}
                  dmIcon={tool.icon_name}
                  dmIconState={tool.icon_state}
                  selected={i === currentAgentToolInfo}
                  onClick={() => setCurrentAgentToolInfo(i)}
                >
                  {tool.tool_name}
                </ImageButton>
              </Stack.Item>
            ))}
          </Stack>
        </Section>
      </Stack.Item>
      <Stack.Item width={'100%'} height={'100%'}>
        <Section width={'100%'} height={'100%'}>
          {abductorTools[currentAgentToolInfo].content}
        </Section>
      </Stack.Item>
    </Stack>
  );
};

const AdvancedBatonInfo = () => {
  return (
    <Stack maxHeight={'100%'}>
      <Stack.Item>
        Arguably, the Advanced Baton is your most important tool as an agent. It
        serves as your primary weapon of choice to get any crew to co-operate.
        It has four available modes, which you will manually have to cycle
        through. All four modes will be listed in order, along with a brief
        explanation on what it's used for.
        <br />
        Arguably, the Advanced Baton is your most important tool as an agent. It
        serves as your primary weapon of choice to get any crew to co-operate.
        It has four available modes, which you will manually have to cycle
        through. All four modes will be listed in order, along with a brief
        explanation on what it's used for.
        <br />
        Arguably, the Advanced Baton is your most important tool as an agent. It
        serves as your primary weapon of choice to get any crew to co-operate.
        It has four available modes, which you will manually have to cycle
        through. All four modes will be listed in order, along with a brief
        explanation on what it's used for.
        <br />
        Arguably, the Advanced Baton is your most important tool as an agent. It
        serves as your primary weapon of choice to get any crew to co-operate.
        It has four available modes, which you will manually have to cycle
        through. All four modes will be listed in order, along with a brief
        explanation on what it's used for.
        <br />
        Arguably, the Advanced Baton is your most important tool as an agent. It
        serves as your primary weapon of choice to get any crew to co-operate.
        It has four available modes, which you will manually have to cycle
        through. All four modes will be listed in order, along with a brief
        explanation on what it's used for.
        <br />
        Arguably, the Advanced Baton is your most important tool as an agent. It
        serves as your primary weapon of choice to get any crew to co-operate.
        It has four available modes, which you will manually have to cycle
        through. All four modes will be listed in order, along with a brief
        explanation on what it's used for.
        <br />
        Arguably, the Advanced Baton is your most important tool as an agent. It
        serves as your primary weapon of choice to get any crew to co-operate.
        It has four available modes, which you will manually have to cycle
        through. All four modes will be listed in order, along with a brief
        explanation on what it's used for.
        <br />
        Arguably, the Advanced Baton is your most important tool as an agent. It
        serves as your primary weapon of choice to get any crew to co-operate.
        It has four available modes, which you will manually have to cycle
        through. All four modes will be listed in order, along with a brief
        explanation on what it's used for.
        <br />
        Arguably, the Advanced Baton is your most important tool as an agent. It
        serves as your primary weapon of choice to get any crew to co-operate.
        It has four available modes, which you will manually have to cycle
        through. All four modes will be listed in order, along with a brief
        explanation on what it's used for.
        <br />
        Arguably, the Advanced Baton is your most important tool as an agent. It
        serves as your primary weapon of choice to get any crew to co-operate.
        It has four available modes, which you will manually have to cycle
        through. All four modes will be listed in order, along with a brief
        explanation on what it's used for.
      </Stack.Item>
    </Stack>
  );
};

const SilencerInfo = () => {
  return 'silencer info';
};

const AlienPistolInfo = () => {
  return 'gun info';
};

const AgentVestInfo = () => {
  return 'vest info';
};

const HeadgearInfo = () => {
  return 'helmet info';
};

const HeadsetInfo = () => {
  return 'headset info';
};

const AgentBeltInfo = () => {
  return (
    <Stack vertical={true}>
      <Stack.Item align={'center'}>
        <DmIcon
          height={'64px'}
          icon="icons/obj/antags/abductor.dmi"
          icon_state="welder"
        />
        <DmIcon
          height={'64px'}
          icon="icons/obj/antags/abductor.dmi"
          icon_state="screwdriver_a"
        />
        <DmIcon
          height={'64px'}
          icon="icons/obj/antags/abductor.dmi"
          icon_state="wrench"
        />
        <DmIcon
          height={'64px'}
          icon="icons/obj/antags/abductor.dmi"
          icon_state="crowbar"
        />
        <DmIcon
          height={'64px'}
          icon="icons/obj/antags/abductor.dmi"
          icon_state="cutters"
        />
        <DmIcon
          height={'64px'}
          icon="icons/obj/antags/abductor.dmi"
          icon_state="multitool"
        />
        <DmIcon
          height={'64px'}
          icon="icons/obj/antags/abductor.dmi"
          icon_state="welder"
        />
      </Stack.Item>
      <Stack.Divider />
      <Stack.Item>
        <Section>
          Your belt contains an alien-flavoured variant on the standard Toolbox
          tools. You should be familiar with these - they work the same as your
          default welder, crowbar, screwdriver, wrench... but, since they're
          alien, they work a bit faster than usual!
        </Section>
      </Stack.Item>
    </Stack>
  );
};
