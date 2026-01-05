import { useState } from 'react';

import {
  Box,
  Button,
  DmIcon,
  Section,
  Stack,
  Tabs,
} from 'tgui-core/components';
import { useBackend } from '../backend';
import { Window } from '../layouts';
import { createLogger } from '../logging';
import { type Objective, ObjectivePrintout } from './common/Objectives';

var logger = createLogger();

type Info = {
  antag_name: string;
  objectives: Objective[];
  brothers: string;
};

export const AntagInfoXeno = (props) => {
  const { data } = useBackend<Info>();

  var [currentMainTab, setCurrentMainTab] = useState(0);
  var [currentEvoTab, setEvoTab] = useState(0);
  var [isNewPlayer, setNewPlayer] = useState(false);

  const goToAdvicePanel = () => {
    setNewPlayer(true);
    setEvoTab(1);
    setCurrentMainTab(1);
  };
  const tabs = [
    {
      label: 'General information',
      icon: 'info',
      content: <BasicInfoSection fn={goToAdvicePanel} />,
    },
    {
      label: 'Evolution Info',
      icon: 'info',
      content: (
        <EvolutionSection
          evoTab={currentEvoTab}
          setEvoTabFn={setEvoTab}
          newPlayer={isNewPlayer}
        />
      ),
    },
  ];
  return (
    <Window width={750} height={635}>
      <Window.Content>
        <Stack vertical fill>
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

const BasicInfoSection = ({ fn }) => {
  const { data } = useBackend<Info>();
  const { objectives, antag_name } = data;

  return (
    <Stack justify="space-evenly" height="100%" width="100%">
      <Stack.Item grow>
        <Section title={'You are the ' + antag_name} fill fontSize="14px">
          <FlavorSection viewNewPlayerInfo={fn} />
        </Section>
      </Stack.Item>
    </Stack>
  );
};

const FlavorSection = ({ viewNewPlayerInfo }) => {
  return (
    <Stack.Item>
      <Stack vertical textAlign="center" fontSize="14px">
        <Stack.Item>
          <i>Flavor text for Xeno a la heretic panel</i>
        </Stack.Item>
        <Stack.Divider />
        <Stack.Item>
          <b>
            If it's your first time playing as a Xenomorph, or you're unsure
            what to do, it's a good idea to click the button below
          </b>
          <hr />
          <Button onClick={viewNewPlayerInfo}>
            Sure, I could use some advice!
          </Button>
        </Stack.Item>
        <Stack.Divider />
        <Stack.Item>Evo tree goes here.</Stack.Item>
      </Stack>
    </Stack.Item>
  );
};

const EvolutionSection = ({ newPlayer, evoTab, setEvoTabFn }) => {
  const evoTabs = [
    { label: 'General evo path info', icon: 'info', content: 'generic info' },
    {
      label: 'caste1',
      icon: 'info',
      content: <LarvaInfoSection isNewPlayer={newPlayer} />,
    },
    { label: 'caste2', icon: 'info', content: 'drone info' },
    { label: 'caste3', icon: 'info', content: 'hunter info' },
    { label: 'caste4', icon: 'info', content: 'defender info' },
  ];

  //const [currentEvoTab, setEvoTab] = useState(evoTab);

  return (
    <Stack.Item>
      <Section fill>
        <Stack
          justify="space-evenly"
          height="100%"
          width="100%"
          vertical={false}
        >
          <Stack.Item width="20%">
            <Stack vertical>
              <Tabs vertical={true}>
                {evoTabs.map((tab, index) => (
                  <Tabs.Tab
                    key={index}
                    icon={tab.icon}
                    selected={evoTab === index}
                    onClick={() => setEvoTabFn(index)}
                  >
                    {tab.label}
                  </Tabs.Tab>
                ))}
              </Tabs>
            </Stack>
          </Stack.Item>
          <Stack.Divider />
          <Stack.Item grow width="80%">
            {evoTabs[evoTab].content}
          </Stack.Item>
        </Stack>
      </Section>
    </Stack.Item>
  );
};

const LarvaInfoSection = ({ isNewPlayer }) => {
  return (
    <Section fill>
      awawawa
      {isNewPlayer.toString()}
    </Section>
  );
};
