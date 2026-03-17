"use client";

import { defineRegistry } from "@json-render/react";
import { catalog } from "./catalog";

import {
  Stack,
  Card,
  Heading,
  Text,
  Metric,
  Button,
  Badge,
  Divider,
  Avatar,
  ProgressBar,
  ContractCard,
  Table,
  TextInput,
  Pagination,
  Select,
} from "./components";

import {
  pbListAction,
  pbViewAction,
  pbCreateAction,
  pbUpdateAction,
  pbDeleteAction,
} from "./actions";

export const { registry, handlers: actionHandlersFactory } = defineRegistry(catalog, {
  components: {
    Stack: ({ props, children }) => <Stack props={props}>{children}</Stack>,
    Card: ({ props, children }) => <Card props={props}>{children}</Card>,
    Heading: ({ props }) => <Heading props={props} />,
    Text: ({ props }) => <Text props={props} />,
    Metric: ({ props }) => <Metric props={props} />,
    Button: ({ props, emit }) => <Button props={props} emit={emit} />,
    Badge: ({ props }) => <Badge props={props} />,
    Divider: ({ props }) => <Divider props={props} />,
    Avatar: ({ props }) => <Avatar props={props} />,
    ProgressBar: ({ props }) => <ProgressBar props={props} />,
    ContractCard: ({ props, emit }) => <ContractCard props={props} emit={emit} />,
    Table: ({ props, emit }) => <Table props={props} emit={emit} />,
    TextInput: ({ props, bindings, emit }) => <TextInput props={props} bindings={bindings} emit={emit} />,
    Pagination: ({ props, emit }) => <Pagination props={props} emit={emit} />,
    Select: ({ props, bindings, emit }) => <Select props={props} bindings={bindings} emit={emit} />,
  },
  actions: {
    button_click: async () => {},
    refresh: async () => {},
    pb_list: pbListAction,
    pb_view: pbViewAction,
    pb_create: pbCreateAction,
    pb_update: pbUpdateAction,
    pb_delete: pbDeleteAction,
  },
});
